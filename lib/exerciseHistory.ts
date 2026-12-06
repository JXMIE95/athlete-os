import { getSetCount, isPreparationExercise, setCompletionFraction, validReportedDuration } from "./sessionSets";
import type { CompletedSessionResult } from "../types/sessionResult";

export type ExerciseTrendEntry = {
  completedAt: string;
  weight?: number;
  reps?: number;
  rpe?: number;
  durationMinutes?: number;
  incomplete?: boolean;
};

export function getExerciseTrend(
  exerciseId: string,
  sessionHistory: CompletedSessionResult[],
  limit = 3,
  now = new Date()
): ExerciseTrendEntry[] {
  const trend: ExerciseTrendEntry[] = [];

  const sorted = sessionHistory.filter(result => Number.isFinite(Date.parse(result.completedAt)) && Date.parse(result.completedAt) <= now.getTime())
    .sort((a,b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
  for (const result of sorted) {
    if (trend.length >= limit) break;

    const sessionExercise = result.session.exercises.find(
      (item) => item.exercise.id === exerciseId && !isPreparationExercise(item)
    );
    if (!sessionExercise) continue;

    const expected = getSetCount(sessionExercise.prescription);
    const logs = [...new Map((result.setLogs[sessionExercise.id] ?? [])
      .filter(log => Number.isInteger(log.setNumber) && log.setNumber >= 1 && log.setNumber <= expected)
      .map(log => [log.setNumber, log])).values()]
      .filter(log => log.quality !== "missed").sort((a,b) => a.setNumber - b.setNumber);
    if (logs.length === 0) continue;

    const lastLog = logs[logs.length - 1];
    trend.push({
      completedAt: result.completedAt,
      weight: lastLog.actualWeight !== undefined && Number.isFinite(lastLog.actualWeight) && lastLog.actualWeight >= 0 ? lastLog.actualWeight : undefined,
      reps: lastLog.actualReps !== undefined && Number.isFinite(lastLog.actualReps) && lastLog.actualReps >= 0 ? lastLog.actualReps : undefined,
      rpe: lastLog.actualRPE !== undefined && Number.isFinite(lastLog.actualRPE) && lastLog.actualRPE >= 0 && lastLog.actualRPE <= 10 ? lastLog.actualRPE : undefined,
      durationMinutes: validReportedDuration(lastLog),
      incomplete: logs.reduce((sum, log) => sum + setCompletionFraction(log, sessionExercise.prescription), 0) < expected,
    });
  }

  return trend;
}

export function formatExerciseTrendLine(entries: ExerciseTrendEntry[]): string | null {
  if (entries.length === 0) return null;

  return entries
    .map((entry) => {
      const parts: string[] = [];
      if (entry.weight !== undefined) parts.push(`${entry.weight}kg`);
      if (entry.reps !== undefined) parts.push(`×${entry.reps}`);
      if (entry.durationMinutes !== undefined) parts.push(`${Math.round(entry.durationMinutes * 10) / 10} min`);
      if (entry.rpe !== undefined) parts.push(`RPE${entry.rpe}`);
      if (entry.incomplete) parts.push("(partial)");
      return parts.length > 0 ? parts.join("") : "—";
    })
    .join(" → ");
}
