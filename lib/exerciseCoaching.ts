import { MASTER_EXERCISES } from "../data/exercises/index";
import type { CoachingTier } from "../types/masterExercise";

export type ExerciseCoachingDetail = {
  coachingTier: CoachingTier;
  setup: string[];
  execution: string[];
  assessmentProtocol?: string[];
};

const MASTER_BY_ID = new Map(MASTER_EXERCISES.map((master) => [master.id, master]));

export function getExerciseCoaching(
  exerciseId: string
): ExerciseCoachingDetail | undefined {
  const master = MASTER_BY_ID.get(exerciseId);
  if (!master) return undefined;

  return {
    coachingTier: master.coachingTier,
    setup: master.setup,
    execution: master.execution,
    assessmentProtocol: master.assessmentProtocol,
  };
}
