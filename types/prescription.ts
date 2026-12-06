import type { Athlete } from "./athlete";
import type { Goal } from "./athlete";
import type { CompetitionPhase } from "./competition";
import type { Exercise } from "./exercise";
import type { TrainingObjective } from "./objectives";
import type { BlueprintId, MovementRequirement } from "./movement";
import type { TrainingIntent } from "./intent";
import type { AthleteState } from "./state";
import type { SessionExercise } from "./sessionExercise";
import type { ExercisePerformanceRecord } from "./sessionResult";

export type LoadStrategy =
  | "submaximal"
  | "autoregulated"
  | "percentage"
  | "bodyweight"
  | "technique"
  | "explosive"
  | "recovery"
  | "none";

export type PrescriptionDensity = "low" | "moderate" | "high";

export type Prescription = {
  sets?: number;
  reps?: string;
  duration?: string;
  targetWeight?: number;
  targetRPE?: number;
  tempo?: string;
  rest?: string;
  estimatedMinutes?: number;
  /** Primary coach-facing note (backward compatible with UI) */
  notes?: string;
  loadStrategy?: LoadStrategy;
  coachingNotes?: string;
  loadReason?: string;
  progressionNotes?: string;
  regressionNotes?: string;
  density?: PrescriptionDensity;
};

export type PrescriptionReadinessTier = "green" | "amber" | "red";

export type PrescriptionDeterminants = {
  blueprintId: BlueprintId;
  movementIntent: TrainingIntent;
  readinessTier: PrescriptionReadinessTier;
  readinessScore: number;
  deloadRequired?: boolean;
  trainingAge: Athlete["trainingAge"];
  painSeverity: number;
  soreness: number;
  energy: number;
  stress: number;
  availableMinutes: number;
  previousSessionCount: number;
  lastRPE?: number;
  lastTargetRPE?: number;
  primaryGoal?: Goal;
  competitionPhase?: CompetitionPhase;
  componentKind?: string;
  /** Reduce sets when training back-to-back after a recent session. */
  backToBackVolumeTrim?: boolean;
};

export type PrescriptionExerciseInput = {
  blueprintId: BlueprintId;
  requirement: MovementRequirement;
  exercise: Exercise;
  athlete: Athlete;
  state: AthleteState;
  readiness: { score: number; status: PrescriptionReadinessTier; limitingFactors: string[]; deloadRequired?: boolean };
  mission?: TrainingObjective;
  performance?: ExercisePerformanceRecord;
  selectionReason?: string;
  competitionPhase?: CompetitionPhase;
  backToBackVolumeTrim?: boolean;
};

export type PrescriptionSlot = {
  exercise: Exercise;
  requirement: MovementRequirement;
  selectionReason: string;
};

export type PrescriptionSessionInput = {
  blueprintId: BlueprintId;
  athlete: Athlete;
  state: AthleteState;
  readiness: PrescriptionExerciseInput["readiness"];
  mission?: TrainingObjective;
  slots: PrescriptionSlot[];
  exercisePerformance?: Record<string, ExercisePerformanceRecord>;
  competitionPhase?: CompetitionPhase;
  backToBackVolumeTrim?: boolean;
};

export type PrescriptionSessionOutput = {
  exercises: SessionExercise[];
  prescriptionReasons: string[];
};
