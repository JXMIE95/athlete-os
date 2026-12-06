/**
 * Backward-compatible prescription shim.
 * Full-context API: import from `./prescriptionEngine`.
 */
import { selectBlueprint, buildBlueprintDecisionInput } from "./blueprintEngine";
import {
  prescribeExerciseLegacy,
  prescribeExercise as prescribeExerciseFull,
  prescribeSession,
  determineSets,
  determineReps,
  determineTempo,
  determineRest,
  determineRPE,
  determineLoadStrategy,
  determineDensity,
  buildPrescriptionDeterminants,
} from "./prescriptionEngine";

export {
  prescribeExerciseFull,
  prescribeSession,
  prescribeExerciseLegacy,
  determineSets,
  determineReps,
  determineTempo,
  determineRest,
  determineRPE,
  determineLoadStrategy,
  determineDensity,
  buildPrescriptionDeterminants,
};

import type { CompetitionPhase } from "../types/competition";
import type { Athlete } from "../types/athlete";
import type { Exercise } from "../types/exercise";
import type { SessionExercise } from "../types/sessionExercise";
import type { AthleteState } from "../types/state";
import type { TrainingObjective } from "../types/objectives";
import type { ExercisePerformanceRecord } from "../types/sessionResult";
import type { ReadinessReport } from "./readiness";

/** Legacy signature — infers blueprint from athlete + state */
export function prescribeExercise({
  exercise,
  athlete,
  state,
  readiness,
  mission,
  performance,
  competitionPhase,
}: {
  exercise: Exercise;
  athlete: Athlete;
  state: AthleteState;
  readiness: ReadinessReport;
  mission?: TrainingObjective;
  performance?: ExercisePerformanceRecord;
  competitionPhase?: CompetitionPhase;
}): SessionExercise {
  const assignment = selectBlueprint(buildBlueprintDecisionInput(athlete, state));
  return prescribeExerciseLegacy({
    exercise,
    athlete,
    state,
    readiness,
    mission,
    performance,
    competitionPhase,
    blueprintId: assignment.blueprintId,
  });
}
