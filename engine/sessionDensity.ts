import type { Athlete } from "../types/athlete";
import type { TrainingIntent } from "../types/intent";
import type { SessionExercise } from "../types/sessionExercise";
import type { AthleteState } from "../types/state";
import type { SessionComponent } from "../types/sessionBlueprint";
import type { ExercisePerformanceRecord } from "../types/sessionResult";
import { findExerciseWithFallback, type ExerciseSearchCriteria } from "./exerciseSearch";
import { prescribeExercise } from "./prescription";
import type { ReadinessReport } from "./readiness";
import { painContraindications } from "./painAdaptation";
import { explosiveRestriction } from "./exerciseLimits";
import { resolveExercise } from "./exerciseGraph";
import type { Contraindication } from "../types/exercise";

export function estimateSessionMinutes(exercises: SessionExercise[]): number {
  return exercises.reduce(
    (sum, entry) => sum + (entry.prescription.estimatedMinutes ?? 5),
    0
  );
}

const FILLER_POOL: Record<TrainingIntent, SessionComponent[]> = {
  develop_lower_force: [
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "pull", category: "accessory", filler: true },
  ],
  develop_upper_force: [
    { kind: "accessory", movementPattern: "rotate", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "pull", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
  ],
  develop_power: [
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "carry", category: "accessory", filler: true },
  ],
  develop_capacity: [
    { kind: "accessory", movementPattern: "carry", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
  ],
  improve_mobility: [
    { kind: "mobility", movementPattern: "mobility", category: "mobility", filler: true },
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
  ],
  improve_skill: [
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
    { kind: "core", movementPattern: "core", category: "accessory", filler: true },
  ],
  build_muscle: [
    { kind: "accessory", movementPattern: "pull", category: "accessory", filler: true },
    { kind: "accessory", movementPattern: "push", category: "accessory", filler: true },
  ],
  restore_recovery: [
    { kind: "mobility", movementPattern: "mobility", category: "mobility", filler: true },
    { kind: "accessory", movementPattern: "mobility", category: "accessory", filler: true },
  ],
};

function buildBaseCriteria(
  state: AthleteState,
  athlete: Athlete,
  maxJointStress: ExerciseSearchCriteria["maxJointStress"],
  maxDifficulty: number | undefined
): Omit<ExerciseSearchCriteria, "intent" | "movementPattern" | "category"> {
  const injuryContraindications = athlete.injuries
    .filter((injury) => injury.severity >= 6)
    .map((injury) => injury.area as Contraindication);

  return {
    availableEquipment: athlete.equipmentAccess,
    maxJointStress,
    maxDifficulty,
    excludeContraindications: [
      ...painContraindications(state),
      ...injuryContraindications,
    ],
  };
}

type FillSessionInput = {
  exercises: SessionExercise[];
  state: AthleteState;
  athlete: Athlete;
  missionIntent: TrainingIntent;
  readiness: ReadinessReport;
  exercisePerformance: Record<string, ExercisePerformanceRecord>;
  maxJointStress: ExerciseSearchCriteria["maxJointStress"];
  maxDifficulty: number | undefined;
};

export function fillSessionToTimeBudget({
  exercises,
  state,
  athlete,
  missionIntent,
  readiness,
  exercisePerformance,
  maxJointStress,
  maxDifficulty,
}: FillSessionInput): { exercises: SessionExercise[]; reasons: string[] } {
  const reasons: string[] = [];

  if (readiness.status === "red" || readiness.deloadRequired || state.availableMinutes < 45) {
    return { exercises, reasons };
  }

  const targetMinutes = Math.round(state.availableMinutes * 0.85);
  const usedIds = new Set(exercises.map((entry) => entry.exercise.id));
  const current = [...exercises];
  let estimated = estimateSessionMinutes(current);

  if (estimated >= targetMinutes) {
    return { exercises: current, reasons };
  }

  const base = buildBaseCriteria(state, athlete, maxJointStress, maxDifficulty);
  const pool = FILLER_POOL[missionIntent] ?? FILLER_POOL.develop_lower_force;
  let fillersAdded = 0;
  const maxFillers = readiness.status === "amber" ? 2 : 4;

  for (const slot of pool) {
    if (estimated >= targetMinutes || fillersAdded >= maxFillers) break;

    const criteria: ExerciseSearchCriteria = {
      ...base,
      intent: slot.searchIntent ?? missionIntent,
      movementPattern: slot.movementPattern,
      category: slot.category,
    };

    const { exercise: match } = findExerciseWithFallback(criteria);
    if (!match || usedIds.has(match.id)) continue;
    const graph = resolveExercise(match).graph;
    if (explosiveRestriction(match, graph, state, readiness)) continue;
    // Filler must never introduce high-intensity work via a relaxed category search.
    if (["power", "skill", "conditioning"].includes(graph.prescriptionCategory) ||
        ["sprint", "jump", "throw", "change_direction", "decelerate", "land"].includes(match.movementPattern)) continue;

    const prescribed = prescribeExercise({
      exercise: match,
      athlete,
      state,
      readiness,
      performance: exercisePerformance[match.id],
    });

    const addedMinutes = prescribed.prescription.estimatedMinutes ?? 5;
    if (estimated + addedMinutes > state.availableMinutes) continue;

    usedIds.add(match.id);
    current.push({
      ...prescribed,
      id: `${match.id}-filler-${fillersAdded}`,
      selectionReason: `Added to fill today's ${state.availableMinutes}-minute session — ${slot.kind} support work.`,
    });

    estimated += addedMinutes;
    fillersAdded += 1;
  }

  if (fillersAdded > 0) {
    reasons.push(
      `Added ${fillersAdded} support exercise${fillersAdded > 1 ? "s" : ""} to build a fuller session (~${estimated} min of work).`
    );
  }

  return { exercises: current, reasons };
}
