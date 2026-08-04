import type { TrainingIntent } from "./intent";
import type { CoachingTier } from "./masterExercise";
import type { BlueprintId, AthleticQuality, MovementPattern } from "./movement";
import type {
  Contraindication,
  Equipment,
  Exercise,
  ExerciseCategory,
  JointStress,
  MuscleGroup,
} from "./exercise";

export const EXERCISE_GRAPH_SCHEMA_VERSION = 1;

export type ExerciseGraphSource = "legacy" | "graph";

export type JointStressMap = {
  shoulder?: JointStress;
  hip?: JointStress;
  lowerBack?: JointStress;
  knee?: JointStress;
  ankle?: JointStress;
};

export type PainModifierAction =
  | "prefer"
  | "reduce_load"
  | "reduce_rom"
  | "swap";

export type PainModifier = {
  area: Contraindication;
  action: PainModifierAction;
  /** Pain severity threshold (1–10) at which modifier applies */
  severity: number;
  swapTo?: string;
};

export type ExerciseGraphNode = {
  id: string;
  name: string;
  version: number;
  source: ExerciseGraphSource;

  movementPattern: MovementPattern;
  movementIntent: TrainingIntent[];
  primaryAthleticQuality: AthleticQuality;
  secondaryAthleticQualities: AthleticQuality[];

  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];

  jointStress: JointStressMap;
  movementComplexity: number;
  skillRequirement: number;

  equipment: Equipment[];
  fatigueCost: number;
  recoveryCost: number;
  timeRequirementMinutes: number;
  difficulty: number;

  prescriptionCategory: ExerciseCategory;
  blueprintCompatibility: BlueprintId[];
  missionCompatibility: TrainingIntent[];

  progressionOptions: string[];
  regressionOptions: string[];
  alternatives: string[];

  contraindications: Contraindication[];
  painModifiers: PainModifier[];

  transferScore: number;
  coachingTier?: CoachingTier;
  mobilityRequirements: string[];

  coachingCues: string[];
  commonErrors: string[];
};

/** Partial override for hand-authored graph entries */
export type ExerciseGraphOverride = Partial<ExerciseGraphNode> & {
  id: string;
};

export type ExerciseGraphRegistry = Record<string, ExerciseGraphNode>;

export type ExerciseGraphResolveOptions = {
  overrides?: Record<string, ExerciseGraphOverride>;
};

/** Backward-compatible view — original Exercise + resolved graph */
export type ResolvedExercise = {
  exercise: Exercise;
  graph: ExerciseGraphNode;
};

export type MovementRequirementFit = {
  fits: boolean;
  score: number;
  reasons: string[];
};

export type PrescriptionGraphProfile = {
  category: ExerciseCategory;
  primaryQuality: AthleticQuality;
  fatigueCost: number;
  recoveryCost: number;
  isPowerSlot: boolean;
  isMobilitySlot: boolean;
  isConditioningSlot: boolean;
  isBodyweight: boolean;
  loadBearing: boolean;
};
