import type { SetLog } from "../types/setLog";
import type { MovementQualityDimension } from "../types/movement";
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

/** A rep range must not become a concatenated number (e.g. 6–8 -> 68). */
export function initialRepCount(reps?: string): string {
  const value = reps?.trim() ?? "";
  return /^\d+$/.test(value) ? value : "";
}

export const MOVEMENT_ISSUE_LABELS: Partial<Record<MovementQualityDimension, string>> = {
  control: "Lost control of the movement",
  position: "Lost alignment or position",
  repeatability: "Could not repeat with consistent form",
  range_of_motion: "Could not achieve controlled range",
  stability: "Lost balance or stability",
  pain_free: "Pain during the movement",
};

export function observedMovementIssues(logs: SetLog[]): MovementQualityDimension[] {
  return [...new Set(logs.flatMap(log => log.movementIssues ?? []))]
    .filter(issue => Object.hasOwn(MOVEMENT_ISSUE_LABELS, issue));
}

export function hasMovementBreakdown(logs: SetLog[]): boolean {
  return logs.some(log => log.formBreakdown === true) || observedMovementIssues(logs).length > 0;
}
