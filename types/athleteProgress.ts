import type { TrainingObjective } from "./objectives";
import type { TrainingDebt, MissedSessionRecord } from "./trainingDebt";
import type {
  CompletedSessionResult,
  ExercisePerformanceRecord,
} from "./sessionResult";
import type { AthleteAdaptationState } from "./adaptation";
import type { AthleteLearningProfile } from "./learning";
import type { BlueprintId } from "./movement";
import type { StarterProgram } from "./onboarding";
import type { CompetitionTarget } from "./competition";
import type { WeekSchedule } from "./weekSchedule";

export type AthleteOnboardingSnapshot = {
  completedAt: string;
  blueprintId: BlueprintId;
  starterProgram: StarterProgram;
  foundationWeekActive: boolean;
  trainingDays: number[];
  competition?: CompetitionTarget;
};

/** Actual submitted check-ins only; no raw recovery questionnaire is retained here. */
export type DailyReadinessObservation = {
  day: string;
  recordedAt: string;
  score: number;
  status: "green" | "amber" | "red";
};

export type AthleteProgress = {
  dailyReadinessHistory?: DailyReadinessObservation[];
  objectives: TrainingObjective[];
  trainingDebt: TrainingDebt[];
  sessionHistory: CompletedSessionResult[];
  exercisePerformance: Record<string, ExercisePerformanceRecord>;
  adaptation?: AthleteAdaptationState;
  learning?: AthleteLearningProfile;
  onboarding?: AthleteOnboardingSnapshot;
  /** Day→mission assignments for the current calendar week (updated on schedule changes). */
  weekSchedule?: WeekSchedule;
  objectiveWeekStart?: string;
  /** Explicit dated missed-session events; optional for existing saved progress. */
  missedSessions?: MissedSessionRecord[];
};
