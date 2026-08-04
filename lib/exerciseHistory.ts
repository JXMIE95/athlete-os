import type { CompletedSessionResult } from "../types/sessionResult";

export type ExerciseTrendEntry = {
  completedAt: string;
  weight?: number;
  reps?: number;
  rpe?: number;
};

export function getExerciseTrend(
  exerciseId: string,
  sessionHistory: CompletedSessionResult[],
  limit = 3
): ExerciseTrendEntry[] {
  const trend: ExerciseTrendEntry[] = [];

  for (const result of sessionHistory) {
    if (trend.length >= limit) break;

    const sessionExercise = result.session.exercises.find(
      (item) => item.exercise.id === exerciseId
    );
    if (!sessionExercise) continue;

    const logs = (result.setLogs[sessionExercise.id] ?? []).filter(
      (log) => log.quality !== "missed"
    );
    if (logs.length === 0) continue;

    const lastLog = logs[logs.length - 1];
    trend.push({
      completedAt: result.completedAt,
      weight: lastLog.actualWeight ?? lastLog.targetWeight,
      reps: lastLog.actualReps,
      rpe: lastLog.actualRPE,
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
      if (entry.rpe !== undefined) parts.push(`RPE${entry.rpe}`);
      return parts.length > 0 ? parts.join("") : "—";
    })
    .join(" → ");
}
