import type { CompletedSessionResult } from "../types/sessionResult";

export function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - day);
  return d;
}

export function endOfWeek(weekStart: Date): Date {
  const d = new Date(weekStart);
  d.setDate(d.getDate() + 7);
  return d;
}

export function sessionsCompletedThisWeek(
  sessionHistory: CompletedSessionResult[],
  now = new Date()
): CompletedSessionResult[] {
  const weekStart = startOfWeek(now);
  const weekEnd = endOfWeek(weekStart);

  return sessionHistory.filter((entry) => {
    const completed = new Date(entry.completedAt);
    return completed >= weekStart && completed < weekEnd && completed <= now && !entry.session.isRecoverySession && entry.objectiveId !== "recovery-movement";
  });
}

/** Match a completed session to a calendar training day (newest session wins). */
export function sessionByTrainingDay(
  sessionHistory: CompletedSessionResult[],
  dayOfWeek: number,
  now = new Date()
): CompletedSessionResult | undefined {
  const weekStart = startOfWeek(now);
  const weekEnd = endOfWeek(weekStart);

  return [...sessionHistory].sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt)).find((entry) => {
    if (entry.objectiveId === "recovery-movement" || entry.session.isRecoverySession) return false;
    const completed = new Date(entry.completedAt);
    if (!Number.isFinite(completed.getTime()) || completed < weekStart || completed >= weekEnd || completed > now) return false;
    return completed.getDay() === dayOfWeek;
  });
}
