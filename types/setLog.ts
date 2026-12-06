import type { MovementQualityDimension } from "./movement";

export type SetQuality = "great" | "good" | "hard" | "missed";

export type SetLog = {
  setNumber: number;
  targetReps?: string;
  targetWeight?: number;
  targetRPE?: number;
  actualReps?: number;
  /** Athlete-reported active duration of a timed block or hold, in seconds. */
  actualDurationSeconds?: number;
  actualWeight?: number;
  actualRPE?: number;
  formBreakdown?: boolean;
  /** Optional observed issues, not inferred numerical assessment scores. */
  movementIssues?: MovementQualityDimension[];
  quality: SetQuality;
  completedAt: string;
};

export type ExerciseSetLogs = {
  sessionExerciseId: string;
  sets: SetLog[];
};

export type SessionSetLogs = Record<string, SetLog[]>;
