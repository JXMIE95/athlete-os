import type { Athlete } from "./athlete";
import type { Equipment, ExerciseCategory } from "./exercise";
import type { BlueprintId, MovementPattern } from "./movement";
import type { AthleteState } from "./state";
import type { AthleteProgress } from "./athleteProgress";
import type { CompletedSessionResult } from "./sessionResult";
import type { AthleteAdaptationState } from "./adaptation";
import type { SessionExerciseOutcome } from "./adaptation";

export type ResponderType = "fast" | "average" | "slow" | "unknown";

export type StimulusType =
  | "strength"
  | "power"
  | "mobility"
  | "conditioning"
  | "sprint"
  | "plyometrics"
  | "high_volume"
  | "high_intensity"
  | "tempo"
  | "density"
  | "unilateral"
  | "posterior_chain"
  | "recovery";

export type ConditioningStyle = "zone2" | "intervals" | "mixed" | "unknown";

export type LearningEventType =
  | "exercise_success"
  | "exercise_skip"
  | "exercise_failure"
  | "exercise_substitution"
  | "pattern_success"
  | "pattern_struggle"
  | "pain_observation"
  | "recovery_observation"
  | "duration_preference"
  | "compliance_observation"
  | "stimulus_response";

export type LearningEvent = {
  id: string;
  type: LearningEventType;
  sessionId: string;
  occurredAt: string;
  exerciseId?: string;
  pattern?: MovementPattern;
  stimulus?: StimulusType;
  message: string;
  weight: number;
};

export type ExercisePreference = {
  exerciseId: string;
  exerciseName: string;
  /** −100 to +100 — higher = preferred */
  preferenceScore: number;
  completionCount: number;
  skipCount: number;
  failureCount: number;
  successCount: number;
  substitutionCount: number;
  averageRPE?: number;
  lastObservedAt?: string;
  evidenceCount: number;
};

export type MovementPreference = {
  pattern: MovementPattern;
  /** −100 to +100 */
  preferenceScore: number;
  strengthScore: number;
  qualityTrend: number;
  exposureCount: number;
  successCount: number;
  struggleCount: number;
  painOccurrences: number;
  evidenceCount: number;
};

export type RecoveryProfile = {
  typicalRecoveryHours: number;
  recoveryAfterUpperBody: number;
  recoveryAfterLowerBody: number;
  recoveryAfterSprint: number;
  recoveryAfterPower: number;
  sleepSensitivity: number;
  stressSensitivity: number;
  /** Placeholder — not yet inferred from data */
  nutritionSensitivity: number;
  readinessReliability: number;
  fatigueAccumulationRate: number;
  observations: number;
};

export type AdaptationProfile = {
  responderType: ResponderType;
  stimulusResponse: Partial<Record<StimulusType, number>>;
  observations: number;
  lastUpdatedAt?: string;
};

export type BehaviourPattern = {
  consistencyScore: number;
  missedSessionCount: number;
  preferredTrainingDays: number[];
  sessionCompletionRate: number;
  exerciseCompliance: number;
  mobilityCompliance: number;
  conditioningCompliance: number;
  averageSessionMinutes: number;
  averageRPE?: number;
  /** Placeholder */
  motivationTrend: number;
  sessionsObserved: number;
};

export type CoachInsight = {
  id: string;
  category:
    | "exercise"
    | "movement"
    | "recovery"
    | "adaptation"
    | "behaviour"
    | "pain"
    | "duration";
  message: string;
  confidence: number;
  evidenceCount: number;
  createdAt: string;
  /** Higher = more recent / relevant */
  priority: number;
  active: boolean;
};

export type LearningRecommendation = {
  kind:
    | "exercise_bias"
    | "movement_bias"
    | "recovery_bias"
    | "blueprint_bias"
    | "duration_cap"
    | "avoid_exercise"
    | "prefer_exercise"
    | "insight";
  target?: string;
  bias: number;
  message: string;
  priority: number;
};

export type AthleteLearningProfile = {
  athleteId: string;
  exercisePreferences: Record<string, ExercisePreference>;
  movementPreferences: Partial<Record<MovementPattern, MovementPreference>>;
  recovery: RecoveryProfile;
  adaptation: AdaptationProfile;
  behaviour: BehaviourPattern;
  favouriteExercises: string[];
  avoidedExercises: string[];
  preferredEquipment: Equipment[];
  preferredMovementPatterns: MovementPattern[];
  preferredSessionDurationMinutes: number;
  preferredConditioningStyle: ConditioningStyle;
  painPatterns: Partial<Record<string, number>>;
  compensations: string[];
  asymmetries: string[];
  insights: CoachInsight[];
  events: LearningEvent[];
  sessionsProcessed: number;
  lastLearnedAt?: string;
};

export type LearningSessionInput = {
  athlete: Athlete;
  state: AthleteState;
  progress: AthleteProgress;
  result: CompletedSessionResult;
  blueprintId: BlueprintId;
  adaptation?: AthleteAdaptationState;
  exerciseOutcomes?: SessionExerciseOutcome[];
};

export type LearningOutcome = {
  profile: AthleteLearningProfile;
  newInsights: CoachInsight[];
  recommendations: LearningRecommendation[];
  events: LearningEvent[];
  messages: string[];
};

export type ExerciseBiasInput = {
  profile: AthleteLearningProfile;
  exerciseId: string;
  pattern: MovementPattern;
  category: ExerciseCategory;
  equipment: Equipment[];
  state: AthleteState;
};

export type MovementBiasInput = {
  profile: AthleteLearningProfile;
  pattern: MovementPattern;
  state: AthleteState;
};

export type RecoveryBiasInput = {
  profile: AthleteLearningProfile;
  state: AthleteState;
  sessionType?: "upper" | "lower" | "sprint" | "power" | "mixed";
};

export type BlueprintBiasInput = {
  profile: AthleteLearningProfile;
  blueprintId: BlueprintId;
  state: AthleteState;
};
