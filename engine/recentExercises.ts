import type { CompletedSessionResult } from "../types/sessionResult";
import type { MovementPattern } from "../types/movement";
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
  const sorted = [...sessionHistory].sort(
    (a, b) =>
      new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );

  const limited = options?.maxSessions
    ? sorted.slice(0, options.maxSessions)
    : sorted;

  for (const entry of limited) {
    const completed = new Date(entry.completedAt);

    if (options?.sameWeekOnly && completed < weekStart) continue;

    if (options?.withinDays !== undefined) {
      const ms =
        now.getTime() - completed.getTime();
      if (ms > options.withinDays * 24 * 60 * 60 * 1000) continue;
    }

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
  options?: { maxSessions?: number }
): Partial<Record<MovementPattern, number>> {
  const stress: Partial<Record<MovementPattern, number>> = {};
  const sorted = [...sessionHistory].sort(
    (a, b) =>
      new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );
  const limited = options?.maxSessions
    ? sorted.slice(0, options.maxSessions)
    : sorted.slice(0, 3);

  for (const entry of limited) {
    for (const item of entry.session.exercises) {
      const pattern = canonicalPattern(item.exercise.movementPattern);
      stress[pattern] = (stress[pattern] ?? 0) + 1;
    }
  }

  return stress;
}
