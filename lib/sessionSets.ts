import type { SessionExercise } from "../types/sessionExercise";
import type { Prescription } from "../types/prescription";

export function getSetCount(prescription: Prescription): number {
  if (prescription.duration && !prescription.sets) return 1;
  return Math.max(1, prescription.sets ?? 1);
}

export function isDurationBlock(prescription: Prescription): boolean {
  return Boolean(prescription.duration && !prescription.sets);
}

export type SessionSetPosition = { exerciseIndex: number; setIndex: number };

type SetPlanEntry = { id: string; prescription: Prescription };
type LoggedSetNumbers = Record<string, { setNumber: number }[]>;

export function firstUnloggedSet(
  exercises: SetPlanEntry[],
  logs: LoggedSetNumbers
): SessionSetPosition | null {
  for (let exerciseIndex = 0; exerciseIndex < exercises.length; exerciseIndex++) {
    const exercise = exercises[exerciseIndex];
    const logged = new Set((logs[exercise.id] ?? []).map(set => set.setNumber));
    for (let setIndex = 0; setIndex < getSetCount(exercise.prescription); setIndex++) {
      if (!logged.has(setIndex + 1)) return { exerciseIndex, setIndex };
    }
  }
  return null;
}

export function countLoggedSets(exercises: SetPlanEntry[], logs: LoggedSetNumbers): number {
  return exercises.reduce((total, exercise) => {
    const count = getSetCount(exercise.prescription);
    const valid = new Set((logs[exercise.id] ?? []).map(set => set.setNumber)
      .filter(n => Number.isInteger(n) && n >= 1 && n <= count));
    return total + valid.size;
  }, 0);
}

/** Preserve mobility and power working slots while excluding real preparation. */
export function isPreparationExercise(entry: SessionExercise): boolean {
  return Boolean(entry.preparation || entry.rampSet || entry.exercise.category === "warmup" ||
    entry.sessionPhase === "raise" || entry.sessionPhase === "activate" || entry.id.includes("-prep-"));
}
