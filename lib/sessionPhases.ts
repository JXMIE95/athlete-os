import type { SessionExercise } from "../types/sessionExercise";
import {
  SESSION_PHASE_HINTS,
  SESSION_PHASE_LABELS,
  SESSION_PHASE_ORDER,
  type SessionPhase,
} from "../types/sessionPhase";

export function groupExercisesByPhase(
  exercises: SessionExercise[]
): Array<{ phase: SessionPhase; exercises: SessionExercise[] }> {
  const buckets = new Map<SessionPhase, SessionExercise[]>();

  for (const exercise of exercises) {
    const phase = exercise.sessionPhase ?? "train";
    const list = buckets.get(phase) ?? [];
    list.push(exercise);
    buckets.set(phase, list);
  }

  return SESSION_PHASE_ORDER.filter((phase) => buckets.has(phase)).map(
    (phase) => ({
      phase,
      exercises: buckets.get(phase)!,
    })
  );
}

export function phaseLabel(phase: SessionPhase): string {
  return SESSION_PHASE_LABELS[phase];
}

export function phaseHint(phase: SessionPhase): string {
  return SESSION_PHASE_HINTS[phase];
}

export function formatPrescription(sessionExercise: SessionExercise): string {
  const { prescription } = sessionExercise;
  if (prescription.duration) return prescription.duration;
  if (prescription.sets && prescription.reps) {
    return `${prescription.sets} × ${prescription.reps}`;
  }
  return "—";
}
