import { getExerciseCoaching } from "../lib/exerciseCoaching";
import type { SessionExercise } from "../types/sessionExercise";

export function enrichSessionExercise(
  entry: SessionExercise,
  options?: { foundationSlot?: boolean }
): SessionExercise {
  const coaching = getExerciseCoaching(entry.exercise.id);
  if (!coaching && !options?.foundationSlot) return entry;

  return {
    ...entry,
    coaching,
    foundationSlot: options?.foundationSlot,
  };
}

export function enrichSessionExercises(
  exercises: SessionExercise[],
  options?: { foundationSlots?: Set<string> }
): SessionExercise[] {
  return exercises.map((entry) =>
    enrichSessionExercise(entry, {
      foundationSlot: options?.foundationSlots?.has(entry.exercise.id),
    })
  );
}
