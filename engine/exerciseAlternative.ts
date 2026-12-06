import type { Athlete } from "../types/athlete";
import type { Equipment, Exercise, JointStress } from "../types/exercise";
import type { TrainingIntent } from "../types/intent";
import type { AthleteState } from "../types/state";
import { painContraindications } from "./painAdaptation";
import { deriveExerciseSelectionLimits, listedExerciseLookup, noAdditionalJointStress } from "./exerciseLimits";
import { resolveExercise } from "./exerciseGraph";
import { calculateReadiness, type ReadinessReport } from "./readiness";
import { EXERCISES } from "../data/exerciseLibrary";
import { findExercises, type ExerciseSearchCriteria } from "./exerciseSearch";

type FindAlternativeInput = {
  currentExercise: Exercise;
  missionIntent: TrainingIntent;
  state: AthleteState;
  athlete: Athlete;
  availableEquipment: Equipment[];
  excludeIds?: string[];
  readiness?: ReadinessReport;
};

function stressValue(stress?: JointStress): number {
  if (stress === "low") return 1;
  if (stress === "moderate") return 2;
  if (stress === "high") return 3;
  return 0;
}

function hasActivePain(state: AthleteState): boolean {
  return Object.values(state.pain).some(
    (pain) => pain.hasPain && pain.severity >= 4
  );
}

function painSeverity(state: AthleteState, area: keyof AthleteState["pain"]): number {
  const pain = state.pain[area];
  return pain.hasPain ? pain.severity : 0;
}

function maxPainSeverity(
  state: AthleteState,
  areas: Array<keyof AthleteState["pain"]>
): number {
  return Math.max(0, ...areas.map((area) => painSeverity(state, area)));
}

function deriveStricterJointStress(
  state: AthleteState,
  currentExercise: Exercise
): ExerciseSearchCriteria["maxJointStress"] {
  const maxJointStress: ExerciseSearchCriteria["maxJointStress"] = {};

  const jointSources: Array<{
    key: keyof NonNullable<ExerciseSearchCriteria["maxJointStress"]>;
    painKeys: Array<keyof AthleteState["pain"]>;
  }> = [
    { key: "shoulder", painKeys: ["shoulder", "upperBack"] },
    { key: "hip", painKeys: ["hip"] },
    { key: "lowerBack", painKeys: ["lowerBack"] },
    { key: "knee", painKeys: ["knee"] },
    { key: "ankle", painKeys: ["ankle"] },
  ];

  for (const { key, painKeys } of jointSources) {
    const level = maxPainSeverity(state, painKeys);
    const currentStress = currentExercise.jointStress[key];

    if (level >= 4) {
      maxJointStress[key] = "low";
    } else if (currentStress) {
      maxJointStress[key] = currentStress;
    }
  }

  return maxJointStress;
}

export function getAlternativeEquipmentOptions(exercise: Exercise): Equipment[] {
  const options = new Set<Equipment>(["bodyweight"]);

  for (const candidate of Object.values(EXERCISES)) {
    if (
      candidate.movementPattern === exercise.movementPattern &&
      candidate.category === exercise.category
    ) {
      candidate.equipment.forEach((item) => options.add(item));
    }
  }

  return Array.from(options).sort();
}

export function findAlternative(input: FindAlternativeInput): Exercise | undefined {
  return findAlternativeOptions(input)[0];
}

export function findAlternativeOptions({
  currentExercise,
  missionIntent,
  state,
  athlete,
  availableEquipment,
  excludeIds = [],
  readiness = calculateReadiness(state),
}: FindAlternativeInput): Exercise[] {
  const exclude = new Set([currentExercise.id, ...excludeIds]);
  const lookup = listedExerciseLookup({ ...athlete, equipmentAccess: availableEquipment }, state, readiness);
  const current = resolveExercise(currentExercise).graph;

  const criteria: ExerciseSearchCriteria = {
    intent: missionIntent,
    movementPattern: currentExercise.movementPattern,
    category: currentExercise.category,
    availableEquipment,
    maxJointStress: deriveStricterJointStress(state, currentExercise),
    maxDifficulty: Math.min(current.difficulty, deriveExerciseSelectionLimits(athlete, state, { readinessOverride: readiness }).maxDifficulty ?? 5),
    excludeContraindications: [...painContraindications(state), ...athlete.injuries
      .filter((injury) => injury.severity >= 6)
      .map((injury) =>
        injury.area === "lower_back" ? "lower_back" : injury.area
      )] as ExerciseSearchCriteria["excludeContraindications"],
  };

  const candidates = findExercises(criteria).filter(exercise => !exclude.has(exercise.id) && Boolean(lookup(exercise.id)) &&
    exercise.intents.some(intent => currentExercise.intents.includes(intent)) && noAdditionalJointStress(exercise, currentExercise));
  const regression = hasActivePain(state) || readiness.status !== "green" || readiness.deloadRequired || state.deloadRequested;
  if (!regression) return candidates;
  // RULE: RG-006, RG-007 — prefer safe documented regressions, then easier variants.
  const rank = (exercise: Exercise) => {
    const index = currentExercise.regressionOptions.indexOf(exercise.id);
    return index < 0 ? Number.MAX_SAFE_INTEGER : index;
  };
  const stress = (exercise: Exercise) => Object.values(exercise.jointStress)
    .reduce((sum, value) => sum + stressValue(value), 0);
  return candidates.filter(e => rank(e) !== Number.MAX_SAFE_INTEGER ||
    e.difficulty < currentExercise.difficulty)
    .sort((a, b) => rank(a) - rank(b) || a.difficulty - b.difficulty || stress(a) - stress(b));

}
