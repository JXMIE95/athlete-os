import type { CompletedSessionResult } from "../types/sessionResult";
import type { MovementPattern } from "../types/movement";
import { getSetCount, isPreparationExercise, setCompletionFraction } from "../lib/sessionSets";
import { canonicalPattern } from "../types/movement";

function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - day);
  return d;
}

export function exerciseIdsFromSession(
  history: CompletedSessionResult[]
): string[] {
  return history.flatMap((entry) =>
    entry.session.exercises.map((item) => item.exercise.id)
  );
}

export function recentExerciseIdsFromHistory(
  sessionHistory: CompletedSessionResult[],
  options?: {
    now?: Date;
    sameWeekOnly?: boolean;
    withinDays?: number;
    maxSessions?: number;
  }
): Set<string> {
  const now = options?.now ?? new Date();
  const weekStart = startOfWeek(now);
  const ids = new Set<string>();
  const sorted = sessionHistory.filter(entry => {
    const at = Date.parse(entry.completedAt);
    return Number.isFinite(at) && at <= now.getTime() &&
      (!options?.sameWeekOnly || at >= weekStart.getTime()) &&
      (options?.withinDays === undefined || now.getTime() - at <= options.withinDays * 86_400_000);
  }).sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));

  const limited = options?.maxSessions
    ? sorted.slice(0, options.maxSessions)
    : sorted;

  for (const entry of limited) {
    for (const id of exerciseIdsFromSession([entry])) {
      ids.add(id);
    }
  }

  return ids;
}

export function resolveExerciseMemoryPolicy(weekInBlock: number): {
  sameWeekOnly: boolean;
  maxSessions: number;
  withinDays?: number;
} {
  if (weekInBlock <= 1) {
    return { sameWeekOnly: true, maxSessions: 3 };
  }
  return { sameWeekOnly: false, maxSessions: 6, withinDays: 14 };
}

export function buildExerciseDeprioritizeSet(
  sessionHistory: CompletedSessionResult[],
  options?: {
    now?: Date;
    sameWeekOnly?: boolean;
    withinDays?: number;
    maxSessions?: number;
    extraIds?: Set<string>;
  }
): Set<string> {
  const fromHistory = recentExerciseIdsFromHistory(sessionHistory, {
    now: options?.now,
    sameWeekOnly: options?.sameWeekOnly,
    withinDays: options?.withinDays,
    maxSessions: options?.maxSessions,
  });

  const merged = new Set(fromHistory);
  for (const id of options?.extraIds ?? []) {
    merged.add(id);
  }
  return merged;
}

export function recentPatternStressFromHistory(
  sessionHistory: CompletedSessionResult[],
  options?: { maxSessions?: number; now?: Date }
): Partial<Record<MovementPattern, number>> {
  const stress: Partial<Record<MovementPattern, number>> = {};
  const now = options?.now ?? new Date();
  const sorted = sessionHistory.filter(entry => {
    const at = Date.parse(entry.completedAt);
    return Number.isFinite(at) && at <= now.getTime() && !entry.session.isRecoverySession && entry.objectiveId !== "recovery-movement";
  }).sort(
    (a, b) =>
      new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );
  const limited = options?.maxSessions
    ? sorted.slice(0, options.maxSessions)
    : sorted.slice(0, 3);

  for (const entry of limited) {
    for (const item of entry.session.exercises) {
      if (isPreparationExercise(item)) continue;
      const expected = getSetCount(item.prescription);
      const completed = new Map((entry.setLogs[item.id] ?? []).filter(log => Number.isInteger(log.setNumber) && log.setNumber >= 1 && log.setNumber <= expected).map(log => [log.setNumber, log]));
      const fraction = [...completed.values()].reduce((sum, log) => sum + setCompletionFraction(log, item.prescription), 0) / expected;
      if (fraction <= 0) continue;
      const pattern = canonicalPattern(item.exercise.movementPattern);
      stress[pattern] = (stress[pattern] ?? 0) + fraction;
    }
  }

  return stress;
}
