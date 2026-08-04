import type { TrainingIntent } from "./intent";
import type { Contraindication, Equipment, JointStress } from "./exercise";

/**
 * Canonical ATHLETE movement patterns.
 * Source of truth — re-exported from types/exercise.ts for Exercise.movementPattern.
 */
export type MovementPattern =
  | "squat"
  | "hinge"
  | "lunge"
  | "step"
  | "push"
  | "pull"
  | "carry"
  | "rotate"
  | "anti_rotate"
  | "anti_extension"
  | "anti_lateral_flexion"
  | "jump"
  | "land"
  | "sprint"
  | "decelerate"
  | "change_direction"
  | "throw"
  | "crawl"
  | "brace"
  | "breathe"
  | "locomotion"
  /** Legacy exercise-library tag — trunk / core stability work */
  | "core"
  /** Legacy exercise-library tag — mobility prep and tissue work */
  | "mobility";

/** ATHLETE training strategy IDs — matches knowledge/blueprints/ */
export type BlueprintId =
  | "athletic-foundation"
  | "strength"
  | "hypertrophy"
  | "hybrid"
  | "performance"
  | "running"
  | "hyrox"
  | "fat-loss"
  | "longevity"
  | "return-to-sport";

export type AthleticQuality =
  | "strength"
  | "power"
  | "speed"
  | "elasticity"
  | "acceleration"
  | "deceleration"
  | "change_of_direction"
  | "mobility"
  | "stability"
  | "balance"
  | "coordination"
  | "endurance"
  | "work_capacity"
  | "robustness"
  | "skill"
  | "longevity";

export type MovementQualityDimension =
  | "range_of_motion"
  | "control"
  | "tempo"
  | "position"
  | "balance"
  | "coordination"
  | "stability"
  | "rhythm"
  | "intent"
  | "pain_free"
  | "repeatability";

/** 1 = entry regression · 5 = advanced expression */
export type ProgressionLevel = 1 | 2 | 3 | 4 | 5;

export type MovementQualityScore = Partial<
  Record<MovementQualityDimension, number>
>;

export type MovementAssessment = {
  pattern: MovementPattern;
  progressionLevel: ProgressionLevel;
  quality: MovementQualityScore;
  /** 0–10; 0 = none */
  painSeverity: number;
  /** Consecutive sessions at current level with passing gates */
  stableSessions?: number;
};

export type MovementGateId =
  | "pain_threshold"
  | "eccentric_control"
  | "position_loss"
  | "repeatability"
  | "readiness"
  | "joint_capacity"
  | "skill_demand";

export type MovementGateResult = {
  gateId: MovementGateId;
  passed: boolean;
  message: string;
};

export type MovementRequirementPriority = "required" | "preferred" | "optional";

export type MovementRequirement = {
  id: string;
  pattern: MovementPattern;
  qualities: AthleticQuality[];
  intent: TrainingIntent;
  priority: MovementRequirementPriority;
  minProgressionLevel?: ProgressionLevel;
  maxProgressionLevel?: ProgressionLevel;
  maxJointStress?: JointStress;
  maxSkillDemand?: ProgressionLevel;
  freshRequired?: boolean;
  componentKind?: string;
  rationale: string;
};

export type MovementEngineContext = {
  blueprintId: BlueprintId;
  missionIntent?: TrainingIntent;
  readiness?: "green" | "amber" | "red";
  painAreas?: Contraindication[];
  availableEquipment?: Equipment[];
  availableMinutes?: number;
};

export type MovementPriorityRank = MovementRequirement & {
  score: number;
};

/** Maps legacy exercise tags to canonical pattern families for engine logic */
export const LEGACY_PATTERN_ALIASES: Partial<
  Record<MovementPattern, MovementPattern>
> = {
  core: "brace",
  mobility: "locomotion",
};

export function canonicalPattern(pattern: MovementPattern): MovementPattern {
  return LEGACY_PATTERN_ALIASES[pattern] ?? pattern;
}
