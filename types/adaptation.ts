import type { Athlete } from "./athlete";
import type { BlueprintId, MovementPattern, MovementQualityDimension } from "./movement";
import type { AthleteState } from "./state";
import type { AthleteProgress } from "./athleteProgress";
import type { CompletedSessionResult } from "./sessionResult";
import type { TrainingDebt } from "./trainingDebt";
import type { BlueprintSwitchRecommendation } from "./blueprint";

/** Legacy event types — used by lib/adaptation.ts */
export type AdaptationEventType =
  | "missed_session"
  | "missed_exercise"
  | "equipment_unavailable"
  | "pain_flag"
  | "poor_sleep"
  | "high_rpe"
  | "low_readiness";

export type AdaptationSeverity = "low" | "moderate" | "high";

export type AdaptationEvent = {
  id: string;
  type: AdaptationEventType;
  severity: AdaptationSeverity;
  notes?: string;
  exerciseId?: string;
  createdAt: string;
};

export type AdaptationDecision = {
  id: string;
  eventId: string;
  action:
    | "continue_as_planned"
    | "reduce_load"
    | "reduce_volume"
    | "swap_exercise"
    | "move_session"
    | "drop_low_priority_work"
    | "recovery_session";
  message: string;
};

export type AdaptationDimension =
  | "strength"
  | "power"
  | "mobility"
  | "conditioning"
  | "movement_quality"
  | "joint_capacity"
  | "sprint_exposure"
  | "jump_exposure"
  | "posterior_chain"
  | "unilateral_capacity"
  | "recovery"
  | "fatigue"
  | "training_debt"
  | "blueprint_progress";

export type DimensionScore = {
  /** 0–100 — higher = better served / more ready */
  score: number;
  /** Recent trend (−10 to +10) */
  trend: number;
  sessionsSinceExposure: number;
};

export type ProgressionFlag = {
  dimension: AdaptationDimension;
  pattern?: MovementPattern;
  exerciseId?: string;
  message: string;
  confidence: number;
};

export type RegressionFlag = {
  dimension: AdaptationDimension;
  pattern?: MovementPattern;
  exerciseId?: string;
  message: string;
  severity: AdaptationSeverity;
};

export type AthleteAdaptationState = {
  dimensions: Partial<Record<AdaptationDimension, DimensionScore>>;
  movementScores: Partial<Record<MovementPattern, number>>;
  fatigue: number;
  recovery: number;
  /** Applied to next readiness calculation (−15 to +5) */
  readinessModifier: number;
  progressionFlags: ProgressionFlag[];
  regressionFlags: RegressionFlag[];
  blueprintId: BlueprintId;
  blueprintProgress: number;
  consecutiveStrongSessions: number;
  consecutiveWeakSessions: number;
  lastAdaptedAt?: string;
};

export type SessionExerciseOutcome = {
  sessionExerciseId: string;
  exerciseId: string;
  pattern: MovementPattern;
  category: string;
  preparation?: boolean;
  formBreakdown?: boolean;
  movementIssues?: MovementQualityDimension[];
  completed: boolean;
  skipped: boolean;
  setsCompleted: number;
  setsExpected: number;
  averageRPE?: number;
  targetRPE?: number;
  exceededPrescription: boolean;
  failedPrescription: boolean;
};

export type AdaptationSessionInput = {
  athlete: Athlete;
  state: AthleteState;
  progress: AthleteProgress;
  result: CompletedSessionResult;
  blueprintId: BlueprintId;
  readinessAtSession?: { score: number; status: "green" | "amber" | "red" };
  /** Post-session check-in when available */
  postSessionState?: AthleteState;
};

export type AdaptationCalculation = {
  previous: AthleteAdaptationState;
  updated: AthleteAdaptationState;
  exerciseOutcomes: SessionExerciseOutcome[];
  events: AdaptationEvent[];
  deltaFatigue: number;
  deltaRecovery: number;
};

export type NextSessionRecommendation = {
  kind:
    | "progress_load"
    | "reduce_load"
    | "add_mobility"
    | "add_recovery"
    | "add_power"
    | "reduce_intensity"
    | "blueprint_progression"
    | "blueprint_regression"
    | "movement_focus"
    | "maintain";
  message: string;
  priority: number;
};

export type AdaptationOutcome = {
  progress: AthleteProgress;
  adaptation: AthleteAdaptationState;
  calculation: AdaptationCalculation;
  coachNotes: string[];
  nextSessionRecommendations: NextSessionRecommendation[];
  blueprintRecommendation: BlueprintSwitchRecommendation;
  movementFocus: MovementPattern[];
  recoveryFocus: string[];
  messages: string[];
};

export type FatigueInput = {
  sessionDuration: number;
  averageRPE?: number;
  completionRate: number;
  exerciseOutcomes: SessionExerciseOutcome[];
  previousFatigue: number;
  elapsedDays?: number;
  readinessStatus: "green" | "amber" | "red";
};

export type RecoveryInput = {
  sleepHours: number;
  soreness: number;
  stress: number;
  energy: number;
  previousRecovery: number;
  sessionFatigueAdded: number;
  painSeverity: number;
};

export type ProgressionInput = {
  exerciseOutcomes: SessionExerciseOutcome[];
  adaptation: AthleteAdaptationState;
  completionRate: number;
  averageRPE?: number;
};

export type RegressionInput = {
  exerciseOutcomes: SessionExerciseOutcome[];
  adaptation: AthleteAdaptationState;
  completionRate: number;
  painSeverity: number;
  consecutiveWeakSessions: number;
};

export type BlueprintAdaptationInput = {
  athlete: Athlete;
  blueprintId: BlueprintId;
  adaptation: AthleteAdaptationState;
  consecutiveStrongSessions: number;
  consecutiveWeakSessions: number;
  trainingDebt: TrainingDebt[];
};

export type MovementFocusRecommendation = {
  patterns: MovementPattern[];
  reasons: string[];
};

export type RecoveryFocusRecommendation = {
  focuses: string[];
  reasons: string[];
};
