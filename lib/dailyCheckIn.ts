import type { AthleteState } from "../types/state";

export function localDayKey(date: Date): string {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

export function previousDayKey(date: Date): string {
  const previous = new Date(date);
  previous.setDate(previous.getDate() - 1);
  return localDayKey(previous);
}

export function encodeDailyCheckIn(state: AthleteState, now = new Date()): string {
  return JSON.stringify({ day: localDayKey(now), recordedAt: now.toISOString(), state });
}

export function decodeDailyCheckIn(raw: string | null, now = new Date()): AthleteState | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    const time = Date.parse(value?.recordedAt);
    if (value?.day !== localDayKey(now) || !Number.isFinite(time) || time > now.getTime() ||
      !value.state || typeof value.state !== "object" || !value.state.pain) return null;
    return value.state as AthleteState;
  } catch {
    return null;
  }
}
