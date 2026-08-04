import type { TrainingIntent } from "./intent";
import type {
  AthleticQuality,
  BlueprintId,
  MovementPattern,
} from "./movement";
import type {
  Contraindication,
  Equipment,
  Exercise,
  ExerciseCategory,
  JointStress,
  MuscleGroup,
} from "./exercise";
import type { PainModifier } from "./exerciseGraph";

export const MASTER_EXERCISE_SCHEMA_VERSION = 1;

export type CoachingTier = "gold" | "standard" | "extended";

/** ATHLETE database taxonomy — distinct from prescription slot category */
export type DatabaseCategory =
  | "movement_prep"
  | "lower_body"
  | "upper_body"
  | "power"
  | "speed"
  | "core"
  | "conditioning"
  | "recovery";

export type SportTag =
  | "general"
  | "running"
  | "hyrox"
  | "field"
  | "court"
  | "combat"
  | "olympic"
  | "team";

export type ExerciseProgramming = {
  repRange: string;
  setRange: string;
  tempo: string;
  rpe: string;
  rest: string;
  frequency: string;
};

export type MasterExercise = {
  version: number;

  /** Identity */
  id: string;
  slug: string;
  name: string;
  aliases: string[];

  /** Taxonomy */
  databaseCategory: DatabaseCategory;
  subcategory: string;
  category: ExerciseCategory;
  equipment: Equipment[];
  primaryGoal: Exercise["primaryGoal"];

  /** Movement */
  movementPattern: MovementPattern;
  movementIntent: TrainingIntent[];
  movementComplexity: number;
  skillLevel: number;

  /** Athletic qualities */
  primaryQuality: AthleticQuality;
  secondaryQualities: AthleticQuality[];
  transferScore: number;

  /** Programming */
  programming: ExerciseProgramming;

  /** Body */
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  jointStress: {
    shoulder?: JointStress;
    hip?: JointStress;
    lowerBack?: JointStress;
    knee?: JointStress;
    ankle?: JointStress;
  };
  mobilityRequirements: string[];

  /** Recovery demand */
  fatigueCost: number;
  recoveryCost: number;
  difficulty: number;

  /** Compatibility */
  blueprints: BlueprintId[];
  sports: SportTag[];
  missionCompatibility: TrainingIntent[];

  /** Coaching */
  coachingTier: CoachingTier;
  /** Optional demo video URL */
  videoUrl?: string;
  setup: string[];
  execution: string[];
  assessmentProtocol?: string[];
  coachingCues: string[];
  commonMistakes: string[];
  breathing: string;

  /** Safety */
  contraindications: Contraindication[];
  painModifiers: PainModifier[];
  loadModifiers: string[];

  /** Movement graph — required */
  progressions: string[];
  regressions: string[];
  alternatives: string[];
  prerequisites: string[];
};

export type MasterExerciseRecord = Record<string, MasterExercise>;

/** Compact authoring input — builder enriches the rest */
export type CompactExerciseInput = {
  id: string;
  name: string;
  databaseCategory: DatabaseCategory;
  subcategory: string;
  movementPattern: MovementPattern;
  equipment: Equipment[];
  primaryGoal: Exercise["primaryGoal"];
  movementIntent: TrainingIntent[];
  difficulty: number;
  fatigueCost: number;
  recoveryCost: number;
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  contraindications: Contraindication[];
  progressions: string[];
  regressions: string[];
  alternatives: string[];
  prerequisites?: string[];
  coachingCues?: string[];
  commonMistakes?: string[];
  jointStress?: MasterExercise["jointStress"];
  primaryQuality?: AthleticQuality;
  secondaryQualities?: AthleticQuality[];
  transferScore?: number;
  aliases?: string[];
  category?: ExerciseCategory;
  skillLevel?: number;
  movementComplexity?: number;
  blueprints?: BlueprintId[];
  sports?: SportTag[];
  setup?: string[];
  execution?: string[];
  breathing?: string;
  painModifiers?: PainModifier[];
  loadModifiers?: string[];
  mobilityRequirements?: string[];
  programming?: Partial<ExerciseProgramming>;
};
