import type { SessionExercise } from "../types/sessionExercise";
import type { TrainingSession } from "../types/session";
import type { SessionSetLogs } from "../types/setLog";
import type { Athlete } from "../types/athlete";
import type { ReadinessReport } from "./readiness";
import { buildRampSetsForExercise } from "./rampSetEngine";
import { estimateSessionMinutes } from "./sessionDensity";

export function canReplaceSessionExercise(session: TrainingSession, index: number, logs: SessionSetLogs): boolean {
  const current = session.exercises[index];
  if (!current || current.rampSet || (logs[current.id]?.length ?? 0) > 0) return false;
  return !session.exercises.some(entry => entry.rampSet && entry.exercise.id === current.exercise.id &&
    (logs[entry.id]?.length ?? 0) > 0);
}

export function planSessionSwap(input: {
  session: TrainingSession; index: number; replacement: SessionExercise;
  logs: SessionSetLogs; athlete: Athlete; readiness: ReadinessReport; availableMinutes: number;
}): { session: TrainingSession; nextIndex: number } | { error: string } {
  const { session, index, logs, athlete, readiness, availableMinutes } = input;
  if (!canReplaceSessionExercise(session, index, logs)) return { error: "This exercise or its ramp sets have already been logged." };
  const current = session.exercises[index];
  if (session.exercises.some(e => e !== current && !e.rampSet && e.exercise.id === input.replacement.exercise.id)) {
    return { error: "This exercise is already in your workout." };
  }
  const replacement = { ...input.replacement, sessionPhase: current.sessionPhase, preparation: current.preparation,
    foundationSlot: current.foundationSlot, slotPriority: current.slotPriority, rampSet: false };
  const exercises: SessionExercise[] = [];
  let nextIndex = 0;
  for (const entry of session.exercises) {
    if (entry.rampSet && entry.exercise.id === current.exercise.id) continue;
    if (entry !== current) { exercises.push(entry); continue; }
    nextIndex = exercises.length;
    if (replacement.sessionPhase === "train") exercises.push(...buildRampSetsForExercise(replacement, athlete, readiness));
    exercises.push(replacement);
  }
  const duration = estimateSessionMinutes(exercises);
  if (duration > availableMinutes) return { error: "This replacement and its preparation exceed the time available. Choose a shorter alternative." };
  return { session: { ...session, exercises, duration }, nextIndex };
}
