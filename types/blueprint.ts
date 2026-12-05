import type { Athlete } from "./athlete";
import type { AthleteState } from "./state";
import type { BlueprintId } from "./movement";

export type { BlueprintId } from "./movement";

export type BlueprintReadinessStatus = "green" | "amber" | "red";

export type BlueprintSport = "running" | "hyrox" | "field" | "none";

/** Optional movement screen results when available */
export type MovementQualityAssessment = {
  /** False forces athletic-foundation */
  overallPass?: boolean;
  /** 0–10 aggregate movement quality */
  overallScore?: number;
  /** False downgrades strength / performance / hybrid / hyrox */
  jointCapacityPass?: boolean;
};

export type BlueprintDecisionInput = {
  athlete: Athlete;
  state: AthleteState;
  /** Onboarding strategy to evaluate against today’s gates during Foundation Week. */
  foundationBlueprintId?: BlueprintId;
  readinessStatus?: BlueprintReadinessStatus;
  /** Persisted strategy from profile — used for switch detection */
  currentBlueprintId?: BlueprintId;
  movementQuality?: MovementQualityAssessment;
  sport?: BlueprintSport;
  /** Weeks until competition; < 12 triggers prep override */
  competitionWeeksAway?: number;
  /** Sustained low readiness — triggers temporary downgrade */
  consecutiveRedSessions?: number;
  /** Hyrox / running prerequisite flags */
  hasRunBase?: boolean;
  hasHybridCapacity?: boolean;
};

export type BlueprintSwitchTrigger =
  | "pain_override"
  | "movement_quality_fail"
  | "joint_capacity_fail"
  | "experience_floor"
  | "readiness_downgrade"
  | "fatigue_downgrade"
  | "goal_routing"
  | "time_constraint"
  | "longevity_modifier"
  | "competition_prep"
  | "hyrox_prerequisite"
  | "strength_prerequisite"
  | "performance_guard"
  | "fat_loss_preservation"
  | "hybrid_default"
  | "equipment_constraint";

export type BlueprintDecisionReason = {
  trigger: BlueprintSwitchTrigger;
  message: string;
};

export type BlueprintExpressionLevel =
  | "full"
  | "amber"
  | "red"
  | "downgraded";

export type BlueprintAssignment = {
  blueprintId: BlueprintId;
  /** 0–1 confidence in this assignment */
  confidence: number;
  reasons: string[];
  warnings: string[];
  downgradedFrom?: BlueprintId;
  decisionReasons: BlueprintDecisionReason[];
  /** Goal-routed candidate before gates/downgrades */
  candidateBlueprintId?: BlueprintId;
  expressionLevel: BlueprintExpressionLevel;
};

export type BlueprintPriorityScores = Partial<Record<BlueprintId, number>>;

export type BlueprintSwitchRecommendation = {
  shouldSwitch: boolean;
  from?: BlueprintId;
  to: BlueprintId;
  triggers: BlueprintSwitchTrigger[];
  reasons: string[];
};
