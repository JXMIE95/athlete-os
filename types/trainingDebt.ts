import type { Athlete } from "./athlete";
import type { BlueprintId, AthleticQuality, MovementPattern, MovementRequirement } from "./movement";
import type { TrainingObjective, ObjectiveIntent } from "./objectives";
import type { AthleteState } from "./state";
import type { CompletedSessionResult } from "./sessionResult";

export type TrainingDebtReason =
  | "missed_session"
  | "missed_exercise"
  | "reduced_volume"
  | "carried_forward"
  | "skipped_slot"
  | "readiness_modified"
  | "pain_modified"
  | "staleness"
  | "under_served";

export type DebtDimension =
  | "blueprint"
  | "movement_pattern"
  | "athletic_quality"
  | "strength"
  | "power"
  | "mobility"
  | "conditioning"
  | "unilateral"
  | "posterior_chain"
  | "sprint_locomotion"
  | "recovery";

/** Legacy persisted objective debt — used by decision engine and progress store */
export type TrainingDebt = {
  id: string;
  objectiveId: string;
  amount: number;
  priority: number;
  createdWeek: number;
  reason: TrainingDebtReason;
  resolved: boolean;
};

export type TrainingDebtEntry = {
  id: string;
  dimension: DebtDimension;
  /** Pattern id, quality id, objective id, or blueprint id */
  key: string;
  amount: number;
  priority: number;
  reason: TrainingDebtReason;
  message: string;
  resolved: boolean;
  createdWeek?: number;
  objectiveId?: string;
};

export type MissedSessionRecord = {
  objectiveId: string;
  objectiveIntent: ObjectiveIntent;
  objectiveName?: string;
  missedAt: string;
  reason?: string;
};

export type SessionHistorySummary = {
  completedSessions: CompletedSessionResult[];
  missedSessions?: MissedSessionRecord[];
  persistedDebt?: TrainingDebt[];
  weekNumber?: number;
  /** Explicit evaluation time for live decisions and historical replay. */
  evaluatedAt?: string;
};

export type MovementPatternDebt = Partial<Record<MovementPattern, number>>;
export type QualityDebt = Partial<Record<AthleticQuality, number>>;
export type BlueprintDebt = Partial<Record<BlueprintId, number>>;

export type TrainingDebtInput = {
  athlete: Athlete;
  state: AthleteState;
  readiness: { score: number; status: "green" | "amber" | "red" };
  blueprintId: BlueprintId;
  objectives: TrainingObjective[];
  movementRequirements?: MovementRequirement[];
  history?: SessionHistorySummary;
  currentMissionId?: string;
};

export type TrainingDebtSnapshot = {
  blueprintDebt: BlueprintDebt;
  movementDebt: MovementPatternDebt;
  qualityDebt: QualityDebt;
  strengthDebt: number;
  powerDebt: number;
  mobilityDebt: number;
  conditioningDebt: number;
  unilateralDebt: number;
  posteriorChainDebt: number;
  sprintLocomotionDebt: number;
  recoveryDebt: number;
  entries: TrainingDebtEntry[];
  ranked: TrainingDebtEntry[];
  explanations: string[];
  /** Legacy objective debts for decision engine / progress store */
  objectiveDebt: TrainingDebt[];
  safetyCapped: boolean;
};

export type DebtMovementPriorityInput = {
  readiness: TrainingDebtInput["readiness"];
  state: AthleteState;
  maxPainSeverity?: number;
};

export type DebtMissionPriorityInput = {
  missionId: string;
  missionIntent: ObjectiveIntent;
  readiness: TrainingDebtInput["readiness"];
  state: AthleteState;
};
