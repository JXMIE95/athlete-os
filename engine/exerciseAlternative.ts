import type { Athlete } from "../types/athlete";
import type { Equipment, Exercise, JointStress } from "../types/exercise";
import type { TrainingIntent } from "../types/intent";
import type { AthleteState } from "../types/state";
import { painContraindications } from "./painAdaptation";
import { deriveExerciseSelectionLimits } from "./exerciseSelector";
import { calculateReadiness } from "./readiness";
import { EXERCISES } from "../data/exerciseLibrary";
import { findExercises, type ExerciseSearchCriteria } from "./exerciseSearch";

type FindAlternativeInput = {
  currentExercise: Exercise;
  missionIntent: TrainingIntent;
  state: AthleteState;
  athlete: Athlete;
  availableEquipment: Equipment[];
  excludeIds?: string[];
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

function alternativeAllowed(exercise: Exercise, state: AthleteState): boolean {
  const pattern = exercise.movementPattern;
  if (calculateReadiness(state).status === "red" &&
      (exercise.category === "power" || pattern === "jump" || pattern === "sprint")) return false;
  if ((pattern === "jump" || pattern === "sprint") &&
      (painSeverity(state, "knee") >= 4 || painSeverity(state, "ankle") >= 4)) return false;
  return !(pattern === "throw" && painSeverity(state, "shoulder") >= 4);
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

export function findAlternative({
  currentExercise,
  missionIntent,
  state,
  athlete,
  availableEquipment,
  excludeIds = [],
}: FindAlternativeInput): Exercise | undefined {
  const exclude = new Set([currentExercise.id, ...excludeIds]);

  const criteria: ExerciseSearchCriteria = {
    intent: missionIntent,
    movementPattern: currentExercise.movementPattern,
    category: currentExercise.category,
    availableEquipment,
    maxJointStress: hasActivePain(state)
      ? deriveStricterJointStress(state, currentExercise)
      : undefined,
    maxDifficulty: deriveExerciseSelectionLimits(athlete, state).maxDifficulty,
    excludeContraindications: [...painContraindications(state), ...athlete.injuries
      .filter((injury) => injury.severity >= 6)
      .map((injury) =>
        injury.area === "lower_back" ? "lower_back" : injury.area
      )] as ExerciseSearchCriteria["excludeContraindications"],
  };

  const candidates = findExercises(criteria).filter(
    (exercise) => !exclude.has(exercise.id) && alternativeAllowed(exercise, state)
  );

  if (hasActivePain(state)) {
    return candidates.sort(
      (a, b) =>
        Object.values(a.jointStress).reduce(
          (sum, stress) => sum + stressValue(stress),
          0
        ) -
        Object.values(b.jointStress).reduce(
          (sum, stress) => sum + stressValue(stress),
          0
        )
    )[0];
  }

  return candidates[0];
}

export function findAlternativeOptions({
  currentExercise,
  missionIntent,
  state,
  athlete,
  availableEquipment,
  excludeIds = [],
}: FindAlternativeInput): Exercise[] {
  const exclude = new Set([currentExercise.id, ...excludeIds]);

  const criteria: ExerciseSearchCriteria = {
    intent: missionIntent,
    movementPattern: currentExercise.movementPattern,
    category: currentExercise.category,
    availableEquipment,
    maxJointStress: hasActivePain(state)
      ? deriveStricterJointStress(state, currentExercise)
      : undefined,
    maxDifficulty: deriveExerciseSelectionLimits(athlete, state).maxDifficulty,
    excludeContraindications: [...painContraindications(state), ...athlete.injuries
      .filter((injury) => injury.severity >= 6)
      .map((injury) =>
        injury.area === "lower_back" ? "lower_back" : injury.area
      )] as ExerciseSearchCriteria["excludeContraindications"],
  };

  return findExercises(criteria).filter((exercise) => !exclude.has(exercise.id) && alternativeAllowed(exercise, state));
}
