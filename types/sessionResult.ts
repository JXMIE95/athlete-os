import type { MovementQualityDimension } from "./movement";
import type { TrainingSession } from "./session";
import type { SessionSetLogs } from "./setLog";

export type SessionResultSummary = {
  totalSets: number;
  completedSets: number;
  missedSets: number;
  completionRate: number;
  averageRPE?: number;
};

export type CompletedSessionResult = {
  id: string;
  completedAt: string;
  session: TrainingSession;
  objectiveId: string;
  objectiveName: string;
  readinessStatus?: "green" | "amber" | "red";
  setLogs: SessionSetLogs;
  summary: SessionResultSummary;
  /** Completion of prescribed training work, excluding preparation. */
  missionSummary?: SessionResultSummary;
};

export type ExercisePerformanceRecord = {
  exerciseId: string;
  lastWeight?: number;
  lastWorkIncomplete?: boolean;
  lastFormBreakdown?: boolean;
  lastMovementIssues?: MovementQualityDimension[];
  lastReps?: number;
  lastTargetRPE?: number;
  lastRPE?: number;
  lastCompletedAt: string;
  sessionCount: number;
  consecutiveUnderTarget?: number;
  consecutiveOverTarget?: number;
};
