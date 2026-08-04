import type { TrainingIntent } from "./intent";
import type { MovementPattern } from "./movement";
import type { CoachingTier } from "./masterExercise";

export type { MovementPattern } from "./movement";

export type ExerciseCategory =
  | "warmup"
  | "skill"
  | "power"
  | "strength"
  | "accessory"
  | "conditioning"
  | "mobility";

export type Equipment =
  | "barbell"
  | "dumbbell"
  | "kettlebell"
  | "sled"
  | "rings"
  | "cable"
  | "machine"
  | "medicine_ball"
  | "bodyweight"
  | "box"
  | "bike"
  | "ski_erg"
  | "pool"
  | "none";

export type JointStress = "low" | "moderate" | "high";

export type MuscleGroup =
  | "quads"
  | "hamstrings"
  | "glutes"
  | "calves"
  | "chest"
  | "back"
  | "shoulders"
  | "triceps"
  | "biceps"
  | "core"
  | "hip_flexors";

export type Contraindication =
  | "shoulder"
  | "hip"
  | "lower_back"
  | "knee"
  | "ankle"
  | "wrist"
  | "elbow";

export type Exercise = {
  id: string;
  name: string;
  category: ExerciseCategory;

  movementPattern: MovementPattern;
  equipment: Equipment[];

  primaryGoal:
    | "strength"
    | "power"
    | "hypertrophy"
    | "conditioning"
    | "mobility"
    | "skill"
    | "tendon_capacity";

  intents: TrainingIntent[];

  difficulty: number;
  fatigueScore: number;
  recoveryScore: number;

  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  contraindications: Contraindication[];
  coachingCues: string[];
  alternatives: string[];
  progressionOptions: string[];
  regressionOptions: string[];

  jointStress: {
    shoulder?: JointStress;
    hip?: JointStress;
    lowerBack?: JointStress;
    knee?: JointStress;
    ankle?: JointStress;
  };

  /** Gold Standard Sprint — engine selection bias */
  coachingTier?: CoachingTier;
  transferScore?: number;
  /** Optional demo video (YouTube embed URL or direct mp4). */
  videoUrl?: string;
};
