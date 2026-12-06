import type { SetLog } from "../types/setLog";
import type { MovementQualityDimension } from "../types/movement";
import type { SessionExercise } from "../types/sessionExercise";
import type { Prescription } from "../types/prescription";

export function getSetCount(prescription: Prescription): number {
  if (prescription.duration && !prescription.sets) return 1;
  const sets = prescription.sets;
  return sets !== undefined && Number.isFinite(sets) && sets >= 1 ? Math.floor(sets) : 1;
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

/** Use the upper end of a rest range; a time budget must not assume short rests. */
export function prescribedRestMinutes(rest?: string, fallback = 1.5): number {
  if (!rest?.trim()) return fallback;
  const match = rest.match(/^(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*(min(?:utes?)?|s(?:ec(?:onds?)?)?)$/i);
  if (!match) return fallback;
  const value = Math.max(Number(match[1]), Number(match[2] ?? match[1]));
  return /^min/i.test(match[3]) ? value : value / 60;
}

/** Recognise the engine's timed prescriptions, including intervals and per-side holds. */
export function prescribedDurationMinutes(duration?: string): number | undefined {
  if (!duration?.trim()) return undefined;
  const interval = duration.match(/(\d+)\s*[×x]\s*(\d+(?:\.\d+)?)\s*(min|sec|s)\b(?:\s+on\s*\/\s*(\d+(?:\.\d+)?)\s*(min|sec|s)\s+off)?/i);
  if (interval) {
    const work = Number(interval[2]) * (interval[3].toLowerCase() === "min" ? 1 : 1/60);
    const rest = Number(interval[4] ?? 0) * (interval[5]?.toLowerCase() === "min" ? 1 : 1/60);
    return Number(interval[1]) * (work + rest);
  }
  const match = duration.match(/^(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*(min(?:utes?)?|s(?:ec(?:onds?)?)?)\b/i);
  if (!match) return undefined;
  const value = Math.max(Number(match[1]), Number(match[2] ?? match[1]));
  return value * (/^min/i.test(match[3]) ? 1 : 1/60) * (/per side|\/side|each side/i.test(duration) ? 2 : 1);
}

/** Estimated block duration, not measured workout time. Account for timed
 * repetitions and between-set rests without silently shortening either. */
export function estimatePrescriptionMinutes(prescription: Prescription): number {
  const sets = getSetCount(prescription);
  const duration = prescribedDurationMinutes(prescription.duration);
  if (prescription.duration && !prescription.sets) return Math.max(1, Math.ceil(duration ?? 5));
  const timedReps = /^\d+(?:\.\d+)?\s*(?:sec|s|min)$/i.test(prescription.reps ?? "")
    ? prescribedDurationMinutes(prescription.reps) : undefined;
  const reps = prescription.reps?.match(/^(\d+)(?:\s*[-–]\s*(\d+))?(?:\s*(?:\/side|each side|per side))?$/i);
  const tempo = prescription.tempo?.match(/^[0-9Xx]{4}$/);
  const secondsPerRep = tempo ? [...tempo[0]].reduce((sum, digit) => sum + (/x/i.test(digit) ? 1 : Number(digit)), 0) : 0;
  const repMinutes = reps && secondsPerRep > 0 ? Math.max(Number(reps[1]), Number(reps[2] ?? reps[1])) *
    (/side/i.test(prescription.reps ?? "") ? 2 : 1) * secondsPerRep / 60 : 0;
  const work = duration ?? timedReps ?? Math.max(1, repMinutes);
  return Math.max(1, Math.ceil(sets * work + Math.max(0, sets - 1) * prescribedRestMinutes(prescription.rest)));
}

/** Minimum valid timed target. An interval description has a fixed total;
 * a duration range is successful at its lower end. */
export function timedTargetMinutes(prescription: Prescription): number | undefined {
  const timed = prescription.duration ?? (/^\d+(?:\.\d+)?\s*(sec|s|min)$/i.test(prescription.reps ?? "") ? prescription.reps : undefined);
  if (!timed) return undefined;
  return prescribedDurationMinutes(timed.replace(/^(\d+(?:\.\d+)?)\s*[-–]\s*\d+(?:\.\d+)?/, "$1"));
}

export function validReportedDuration(log: SetLog): number | undefined {
  const seconds = log.actualDurationSeconds;
  return seconds !== undefined && Number.isFinite(seconds) && seconds >= 0 && seconds <= 86_400 ? seconds / 60 : undefined;
}

/** Preserve compatibility with old logs, but use explicit shortfalls rather
 * than treating a short timed block or under-target rep count as full work. */
export function setCompletionFraction(log: SetLog, prescription: Prescription): number {
  if (log.quality === "missed") return 0;
  const targetMinutes = timedTargetMinutes(prescription);
  const actualMinutes = validReportedDuration(log);
  if (targetMinutes !== undefined && targetMinutes > 0 && actualMinutes !== undefined) {
    return Math.min(1, actualMinutes / targetMinutes);
  }
  // Only unambiguous bilateral numeric targets. Per-side, distance and drill
  // targets use their own units and must not be guessed from a rep number.
  const reps = prescription.reps?.match(/^(\d+)(?:\s*[-–]\s*\d+)?$/);
  const actual = log.actualReps;
  if (reps && Number(reps[1]) > 0 && actual !== undefined && Number.isFinite(actual) && actual >= 0) {
    return Math.min(1, actual / Number(reps[1]));
  }
  return 1;
}
