import { DAY_LABELS } from "../types/competition";

export function isTrainingDayToday(
  trainingDays: number[],
  now = new Date()
): boolean {
  return trainingDays.includes(now.getDay());
}

export function formatTrainingDayList(trainingDays: number[]): string {
  return [...trainingDays]
    .sort((a, b) => a - b)
    .map((day) => DAY_LABELS[day])
    .join(", ");
}

export function nextTrainingDay(
  trainingDays: number[],
  now = new Date()
): { dayOfWeek: number; dayLabel: string; daysUntil: number } | null {
  const sorted = [...new Set(trainingDays)].sort((a, b) => a - b);
  if (sorted.length === 0) return null;

  const today = now.getDay();

  for (let offset = 1; offset <= 7; offset += 1) {
    const dayOfWeek = (today + offset) % 7;
    if (sorted.includes(dayOfWeek)) {
      return {
        dayOfWeek,
        dayLabel: DAY_LABELS[dayOfWeek],
        daysUntil: offset,
      };
    }
  }

  return null;
}
