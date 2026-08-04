import type {
  Athlete,
  BaselineLift,
  Goal,
  Injury,
  InjuryArea,
  TrainingAge,
} from "./athlete";
import type { AthleteProgress } from "./athleteProgress";
import type { BlueprintAssignment } from "./blueprint";
import type { Contraindication, Equipment } from "./exercise";
import type { AthleteLearningProfile } from "./learning";
import type {
  MovementAssessment,
  MovementPattern,
  ProgressionLevel,
} from "./movement";
import type { TrainingDebtSnapshot } from "./trainingDebt";
import type { CompetitionType } from "./competition";
import { DEFAULT_TRAINING_DAYS } from "./competition";
import type { BaselinePattern } from "./baseline";
import { emptyBaselineRecord } from "./baseline";

export type ReadinessBaseline = {
  score: number;
  status: "green" | "amber" | "red";
  limitingFactors: string[];
};

// ─── Schema version ─────────────────────────────────────────────────────────

export const ONBOARDING_SCHEMA_VERSION = 1;

// ─── Section 1: Identity ────────────────────────────────────────────────────

export type UnitSystem = "metric" | "imperial";

export type Sex = "male" | "female" | "other" | "prefer_not_to_say";

export type OnboardingIdentity = {
  name: string;
  age: number;
  sex: Sex;
  heightCm: number;
  weightKg: number;
  units: UnitSystem;
  timezone: string;
};

// ─── Section 2: Goals ───────────────────────────────────────────────────────

export type PrimaryGoal =
  | "athletic_performance"
  | "hybrid_fitness"
  | "strength"
  | "muscle_growth"
  | "fat_loss"
  | "running"
  | "hyrox"
  | "longevity"
  | "return_to_sport"
  | "general_health";

export type OnboardingGoals = {
  primary: PrimaryGoal;
  secondary: PrimaryGoal[];
};

// ─── Section 3: Sport profile ───────────────────────────────────────────────

export type CompetitionLevel =
  | "none"
  | "recreational"
  | "amateur"
  | "competitive"
  | "elite";

export type SeasonPhase = "off_season" | "pre_season" | "in_season" | "post_season";

export type OnboardingSportProfile = {
  currentSports: string[];
  previousSports: string[];
  competitionLevel: CompetitionLevel;
  seasonPhase: SeasonPhase;
  preferredActivities: string[];
};

// ─── Section 4: Training history ────────────────────────────────────────────

export type ExperienceLevel = "none" | "beginner" | "intermediate" | "advanced";

export type OnboardingTrainingHistory = {
  yearsTraining: number;
  resistanceExperience: ExperienceLevel;
  runningExperience: ExperienceLevel;
  olympicLiftingExperience: ExperienceLevel;
  plyometricsExperience: ExperienceLevel;
  crossfitExperience: ExperienceLevel;
  teamSportsExperience: ExperienceLevel;
  currentWeeklySessions: number;
  longestConsistentMonths: number;
};

// ─── Section 5: Equipment ───────────────────────────────────────────────────

export type TrainingEnvironment =
  | "home"
  | "commercial_gym"
  | "minimal"
  | "travel";

export type OnboardingEquipment = {
  environment: TrainingEnvironment;
  available: Equipment[];
};

// ─── Section 6: Schedule ──────────────────────────────────────────────────────

export type OnboardingSchedule = {
  trainingDays: number[];
  preferredSessionMinutes: number;
  preferredTrainingTime: "morning" | "midday" | "afternoon" | "evening" | "flexible";
  recoveryDays: number[];
};

// ─── Section 7: Medical ─────────────────────────────────────────────────────

export type PainReport = {
  area: Contraindication;
  severity: number;
  notes?: string;
};

export type OnboardingMedical = {
  currentPain: PainReport[];
  pastInjuries: Injury[];
  surgeries: string[];
  movementRestrictions: string[];
  contraindications: Contraindication[];
  medicalClearance: boolean;
};

// ─── Section 8: Lifestyle ─────────────────────────────────────────────────

export type ActivityLevel =
  | "sedentary"
  | "lightly_active"
  | "moderately_active"
  | "very_active"
  | "athlete";

export type NutritionQuality = "poor" | "fair" | "good" | "excellent";

export type OnboardingLifestyle = {
  occupation: string;
  dailyActivity: ActivityLevel;
  stress: number;
  sleepHours: number;
  nutritionQuality: NutritionQuality;
  hydration: number;
  alcohol: "none" | "occasional" | "moderate" | "frequent";
  recoveryHabits: string[];
};

// ─── Section 9: Movement assessment ─────────────────────────────────────────

export type MovementAssessmentPattern =
  | "squat"
  | "hinge"
  | "lunge"
  | "push"
  | "pull"
  | "carry"
  | "rotation"
  | "balance"
  | "mobility"
  | "jump"
  | "landing"
  | "sprint"
  | "core_control";

export type AssessmentMode = "self_assessment" | "coach_assessment" | "skipped";

export type PatternQualityRating = {
  pattern: MovementAssessmentPattern;
  mode: AssessmentMode;
  /** 1–5 when assessed; undefined when skipped */
  rating?: number;
  painSeverity?: number;
  notes?: string;
};

export type OnboardingMovementAssessment = {
  patterns: PatternQualityRating[];
};

// ─── Section 10: Strength assessment ────────────────────────────────────────

export type StrengthBand = "none" | "beginner" | "intermediate" | "advanced" | "elite";

export type OnboardingStrengthAssessment = {
  pushUpAbility: StrengthBand | number;
  pullUpAbility: StrengthBand | number;
  squatStrength: StrengthBand | number;
  deadliftStrength: StrengthBand | number;
  singleLegStability: number;
  gripStrength: number;
  skipped: boolean;
};

// ─── Section 11: Conditioning assessment ────────────────────────────────────

export type RunningAbility = "none" | "walk_run" | "recreational" | "trained" | "competitive";

export type OnboardingConditioningAssessment = {
  walkingTolerance: "limited" | "moderate" | "good";
  runningAbility: RunningAbility;
  zone2MinutesComfortable: number;
  intervalTolerance: number;
  vo2Estimate?: number;
  skipped: boolean;
};

// ─── Section 12: Mindset ────────────────────────────────────────────────────

export type OnboardingMindset = {
  biggestChallenge: string;
  confidence: number;
  motivation: number;
  consistency: number;
  previousBarriers: string[];
  enjoyedTrainingStyles: string[];
  dislikedTrainingStyles: string[];
};

// ─── Full input ─────────────────────────────────────────────────────────────

export type OnboardingSectionId =
  | "identity"
  | "goals"
  | "sport"
  | "history"
  | "equipment"
  | "schedule"
  | "medical"
  | "lifestyle"
  | "movement"
  | "strength"
  | "conditioning"
  | "mindset";

export type OnboardingInput = {
  version: number;
  completedAt?: string;
  identity: OnboardingIdentity;
  goals: OnboardingGoals;
  sport: OnboardingSportProfile;
  history: OnboardingTrainingHistory;
  equipment: OnboardingEquipment;
  schedule: OnboardingSchedule;
  medical: OnboardingMedical;
  lifestyle: OnboardingLifestyle;
  movement: OnboardingMovementAssessment;
  strength: OnboardingStrengthAssessment;
  conditioning: OnboardingConditioningAssessment;
  mindset: OnboardingMindset;
};

// ─── Outputs ────────────────────────────────────────────────────────────────

export type OnboardingMovementProfile = {
  assessments: MovementAssessment[];
  overallScore: number;
  overallPass: boolean;
  jointCapacityPass: boolean;
  strengths: string[];
  opportunities: string[];
};

export type CoachingPriority = {
  id: string;
  priority: number;
  dimension: string;
  message: string;
  rationale: string;
};

export type AssessmentScheduleItem = {
  id: string;
  week: number;
  title: string;
  description: string;
  patterns: MovementPattern[];
};

export type CoachSummary = {
  headline: string;
  blueprintExplanation: string;
  opportunities: string[];
  strengths: string[];
  firstPhasePlan: string;
  closingNote: string;
  fullText: string;
};

export type StarterExerciseSlot = {
  day: number;
  phase: "prep" | "strength" | "conditioning" | "recovery";
  exerciseId: string;
  rationale: string;
};

export type StarterProgressionHint = {
  pattern: MovementPattern;
  currentExerciseId: string;
  nextExerciseId: string;
};

export type StarterProgram = {
  week: number;
  title: string;
  totalSessions: number;
  slots: StarterExerciseSlot[];
  progressionPath: StarterProgressionHint[];
};

export type OnboardingResult = {
  version: number;
  completedAt: string;
  athlete: Athlete;
  progress: AthleteProgress;
  blueprint: BlueprintAssignment;
  movementProfile: OnboardingMovementProfile;
  trainingDebt: TrainingDebtSnapshot;
  readinessBaseline: ReadinessBaseline;
  learningProfile: AthleteLearningProfile;
  coachSummary: CoachSummary;
  coachingPriorities: CoachingPriority[];
  assessmentSchedule: AssessmentScheduleItem[];
  starterProgram: StarterProgram;
};

// ─── Form schema metadata (for future React forms) ──────────────────────────

export type FormFieldMeta = {
  id: string;
  label: string;
  whyItMatters: string;
  coachingContext: string;
  required: boolean;
};

export type OnboardingSectionMeta = {
  id: OnboardingSectionId;
  title: string;
  subtitle: string;
  whyItMatters: string;
  estimatedMinutes: number;
  optional: boolean;
  fields: FormFieldMeta[];
};

// ─── Legacy draft (existing UI compatibility) ───────────────────────────────

export type BaselineEntry = {
  value?: number;
  skipped: boolean;
};

/** @deprecated Use OnboardingInput — retained for existing OnboardingFlow */
export type OnboardingDraft = {
  name: string;
  age: number;
  heightCm: number;
  weightKg: number;
  trainingAge: TrainingAge;
  availableDays: 3 | 4 | 5;
  trainingDays: number[];
  goals: Goal[];
  equipmentAccess: Equipment[];
  competitionPrep: boolean;
  competitionType: CompetitionType;
  competitionDate: string;
  baselines: Record<BaselinePattern, BaselineEntry>;
};

// ─── Options for forms ──────────────────────────────────────────────────────

export const PRIMARY_GOAL_OPTIONS: Array<{
  value: PrimaryGoal;
  label: string;
  description: string;
  whyItMatters: string;
}> = [
  {
    value: "athletic_performance",
    label: "Athletic Performance",
    description: "Speed, power, and transferable strength.",
    whyItMatters: "Routes you toward performance blueprint with power and sprint exposure.",
  },
  {
    value: "hybrid_fitness",
    label: "Hybrid Fitness",
    description: "Strength, engine, and movement in balance.",
    whyItMatters: "ATHLETE's default — sustainable strength plus athletic capacity.",
  },
  {
    value: "strength",
    label: "Strength",
    description: "Build force through full range.",
    whyItMatters: "Prioritises compound patterns and progressive loading.",
  },
  {
    value: "muscle_growth",
    label: "Muscle Growth",
    description: "Hypertrophy that supports performance.",
    whyItMatters: "Balances volume and recovery without losing athletic intent.",
  },
  {
    value: "fat_loss",
    label: "Fat Loss",
    description: "Improve composition without losing capability.",
    whyItMatters: "Preserves strength while adding sustainable conditioning.",
  },
  {
    value: "running",
    label: "Running",
    description: "Run faster, longer, and more resilient.",
    whyItMatters: "Adds run-specific debt tracking and locomotion priorities.",
  },
  {
    value: "hyrox",
    label: "Hyrox",
    description: "Hybrid race preparation.",
    whyItMatters: "Combines engine work, strength, and locomotion under fatigue.",
  },
  {
    value: "longevity",
    label: "Longevity",
    description: "Train for decades, not weeks.",
    whyItMatters: "Emphasises joint capacity, mobility, and sustainable volume.",
  },
  {
    value: "return_to_sport",
    label: "Return to Sport",
    description: "Rebuild capacity after injury or time off.",
    whyItMatters: "Conservative progression with pain-adaptive routing.",
  },
  {
    value: "general_health",
    label: "General Health",
    description: "Move well, feel strong, stay consistent.",
    whyItMatters: "Foundation blueprint with balanced, low-overwhelm sessions.",
  },
];

export const GOAL_OPTIONS: Array<{ value: Goal; label: string; description: string }> =
  [
    {
      value: "athletic_performance",
      label: "Athletic Performance",
      description: "Speed, power, and transferable strength.",
    },
    {
      value: "build_muscle",
      label: "Build Muscle",
      description: "Hypertrophy that supports performance.",
    },
    {
      value: "lose_fat",
      label: "Lose Fat",
      description: "Improve body composition without losing capability.",
    },
    {
      value: "mobility",
      label: "Mobility",
      description: "Move better through full, usable ranges.",
    },
    {
      value: "conditioning",
      label: "Conditioning",
      description: "Engine work and repeat-effort capacity.",
    },
  ];

export const TRAINING_AGE_OPTIONS: Array<{
  value: TrainingAge;
  label: string;
  description: string;
}> = [
  {
    value: "beginner",
    label: "Beginner",
    description: "Less than 1 year of consistent training.",
  },
  {
    value: "intermediate",
    label: "Intermediate",
    description: "1–3 years of consistent training.",
  },
  {
    value: "advanced",
    label: "Advanced",
    description: "3+ years with solid movement quality.",
  },
];

export const EQUIPMENT_OPTIONS: Array<{ value: Equipment; label: string }> = [
  { value: "barbell", label: "Barbell" },
  { value: "dumbbell", label: "Dumbbells" },
  { value: "kettlebell", label: "Kettlebells" },
  { value: "sled", label: "Sled" },
  { value: "rings", label: "Rings" },
  { value: "cable", label: "Cable" },
  { value: "machine", label: "Machines" },
  { value: "medicine_ball", label: "Medicine Ball" },
  { value: "box", label: "Plyo Box" },
  { value: "bike", label: "Assault / Air Bike" },
  { value: "ski_erg", label: "SkiErg" },
  { value: "pool", label: "Pool access" },
  { value: "bodyweight", label: "Bodyweight Only" },
];

export const ONBOARDING_SECTIONS: OnboardingSectionMeta[] = [
  {
    id: "identity",
    title: "Who you are",
    subtitle: "So ATHLETE can personalise every decision to you.",
    whyItMatters: "Age, size, and timezone shape recovery expectations and loading.",
    estimatedMinutes: 2,
    optional: false,
    fields: [
      {
        id: "name",
        label: "Name",
        whyItMatters: "Your coach speaks to you — not a user ID.",
        coachingContext: "Used in session summaries and coaching voice.",
        required: true,
      },
    ],
  },
  {
    id: "goals",
    title: "What you're building",
    subtitle: "One primary direction. Secondary goals refine the plan.",
    whyItMatters: "Blueprint selection starts here — mission before method.",
    estimatedMinutes: 2,
    optional: false,
    fields: [],
  },
  {
    id: "sport",
    title: "Sport profile",
    subtitle: "What you play, played, and want to do.",
    whyItMatters: "Season and competition level adjust power and conditioning dose.",
    estimatedMinutes: 3,
    optional: true,
    fields: [],
  },
  {
    id: "history",
    title: "Training history",
    subtitle: "Honest experience — not ego.",
    whyItMatters: "Progression ceilings and exercise complexity start from truth.",
    estimatedMinutes: 4,
    optional: false,
    fields: [],
  },
  {
    id: "equipment",
    title: "Your training space",
    subtitle: "What you can actually use this week.",
    whyItMatters: "Exercise search only surfaces what you can perform.",
    estimatedMinutes: 2,
    optional: false,
    fields: [],
  },
  {
    id: "schedule",
    title: "Your week",
    subtitle: "When and how long you can train.",
    whyItMatters: "Session density and debt recovery respect your calendar.",
    estimatedMinutes: 2,
    optional: false,
    fields: [],
  },
  {
    id: "medical",
    title: "Body status",
    subtitle: "Pain and injury change training — they don't end it.",
    whyItMatters: "Pain adaptation and contraindication filters activate here.",
    estimatedMinutes: 4,
    optional: false,
    fields: [],
  },
  {
    id: "lifestyle",
    title: "Life outside the gym",
    subtitle: "Recovery is part of training.",
    whyItMatters: "Readiness baseline and recovery profile seed from lifestyle.",
    estimatedMinutes: 3,
    optional: false,
    fields: [],
  },
  {
    id: "movement",
    title: "Movement assessment",
    subtitle: "Rate how you move — or skip and let ATHLETE learn.",
    whyItMatters: "Movement engine progression levels and quality gates depend on this.",
    estimatedMinutes: 5,
    optional: true,
    fields: [],
  },
  {
    id: "strength",
    title: "Strength snapshot",
    subtitle: "Estimates are fine — precision comes later.",
    whyItMatters: "Prescription engine uses baselines for load and rep targets.",
    estimatedMinutes: 3,
    optional: true,
    fields: [],
  },
  {
    id: "conditioning",
    title: "Engine check",
    subtitle: "How your cardiovascular system supports training.",
    whyItMatters: "Conditioning debt and session filler priorities start here.",
    estimatedMinutes: 3,
    optional: true,
    fields: [],
  },
  {
    id: "mindset",
    title: "Athlete mindset",
    subtitle: "What helps you show up — and what gets in the way.",
    whyItMatters: "Learning engine seeds behaviour patterns and coaching tone.",
    estimatedMinutes: 3,
    optional: false,
    fields: [],
  },
];

const MOVEMENT_ASSESSMENT_PATTERNS: MovementAssessmentPattern[] = [
  "squat",
  "hinge",
  "lunge",
  "push",
  "pull",
  "carry",
  "rotation",
  "balance",
  "mobility",
  "jump",
  "landing",
  "sprint",
  "core_control",
];

export function createEmptyOnboardingInput(): OnboardingInput {
  return {
    version: ONBOARDING_SCHEMA_VERSION,
    identity: {
      name: "",
      age: 30,
      sex: "prefer_not_to_say",
      heightCm: 175,
      weightKg: 80,
      units: "metric",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    },
    goals: {
      primary: "hybrid_fitness",
      secondary: [],
    },
    sport: {
      currentSports: [],
      previousSports: [],
      competitionLevel: "none",
      seasonPhase: "off_season",
      preferredActivities: [],
    },
    history: {
      yearsTraining: 1,
      resistanceExperience: "beginner",
      runningExperience: "none",
      olympicLiftingExperience: "none",
      plyometricsExperience: "none",
      crossfitExperience: "none",
      teamSportsExperience: "none",
      currentWeeklySessions: 3,
      longestConsistentMonths: 3,
    },
    equipment: {
      environment: "commercial_gym",
      available: ["barbell", "dumbbell", "bodyweight"],
    },
    schedule: {
      trainingDays: [1, 3, 5],
      preferredSessionMinutes: 50,
      preferredTrainingTime: "flexible",
      recoveryDays: [0, 6],
    },
    medical: {
      currentPain: [],
      pastInjuries: [],
      surgeries: [],
      movementRestrictions: [],
      contraindications: [],
      medicalClearance: true,
    },
    lifestyle: {
      occupation: "",
      dailyActivity: "moderately_active",
      stress: 5,
      sleepHours: 7,
      nutritionQuality: "good",
      hydration: 7,
      alcohol: "occasional",
      recoveryHabits: [],
    },
    movement: {
      patterns: MOVEMENT_ASSESSMENT_PATTERNS.map((pattern) => ({
        pattern,
        mode: "skipped" as AssessmentMode,
      })),
    },
    strength: {
      pushUpAbility: "beginner",
      pullUpAbility: "none",
      squatStrength: "beginner",
      deadliftStrength: "beginner",
      singleLegStability: 3,
      gripStrength: 3,
      skipped: false,
    },
    conditioning: {
      walkingTolerance: "good",
      runningAbility: "none",
      zone2MinutesComfortable: 20,
      intervalTolerance: 3,
      skipped: false,
    },
    mindset: {
      biggestChallenge: "",
      confidence: 6,
      motivation: 7,
      consistency: 6,
      previousBarriers: [],
      enjoyedTrainingStyles: [],
      dislikedTrainingStyles: [],
    },
  };
}

export function createEmptyOnboardingDraft(): OnboardingDraft {
  return {
    name: "",
    age: 30,
    heightCm: 175,
    weightKg: 80,
    trainingAge: "intermediate",
    availableDays: 4,
    trainingDays: [...DEFAULT_TRAINING_DAYS[4]],
    goals: ["athletic_performance"],
    equipmentAccess: ["barbell", "dumbbell", "bodyweight"],
    competitionPrep: false,
    competitionType: "general",
    competitionDate: "",
    baselines: emptyBaselineRecord(),
  };
}

export function isOnboardingInputValid(input: OnboardingInput): boolean {
  return (
    input.identity.name.trim().length > 0 &&
    input.goals.primary.length > 0 &&
    input.equipment.available.length > 0 &&
    input.schedule.trainingDays.length > 0 &&
    input.medical.medicalClearance
  );
}

export function isOnboardingDraftValid(draft: OnboardingDraft): boolean {
  const competitionOk =
    !draft.competitionPrep ||
    (draft.competitionDate.length > 0 && draft.competitionType.length > 0);
  return (
    draft.name.trim().length > 0 &&
    draft.goals.length > 0 &&
    draft.equipmentAccess.length > 0 &&
    draft.trainingDays.length >= 2 &&
    competitionOk
  );
}

export function draftToOnboardingInput(draft: OnboardingDraft): OnboardingInput {
  const input = createEmptyOnboardingInput();
  const goals = mapDraftGoalsToOnboardingGoals(draft.goals);

  input.identity.name = draft.name.trim();
  input.identity.age = draft.age;
  input.identity.heightCm = draft.heightCm;
  input.identity.weightKg = draft.weightKg;
  input.goals = goals;
  input.history.resistanceExperience = draft.trainingAge;
  input.history.currentWeeklySessions = draft.availableDays;
  input.equipment.available = draft.equipmentAccess.includes("bodyweight")
    ? draft.equipmentAccess
    : [...draft.equipmentAccess, "bodyweight"];
  input.schedule.trainingDays =
    draft.trainingDays.length > 0
      ? [...draft.trainingDays].sort((a, b) => a - b)
      : trainingDaysForAvailableDays(draft.availableDays);
  input.history.currentWeeklySessions = input.schedule.trainingDays.length;
  input.strength.skipped = Object.values(draft.baselines).every((b) => b.skipped);

  if (draft.competitionPrep && draft.competitionDate) {
    input.sport.currentSports = [draft.competitionType];
    input.sport.seasonPhase =
      new Date(draft.competitionDate).getTime() - Date.now() < 21 * 86400000
        ? "in_season"
        : "pre_season";
  }

  return input;
}

function mapDraftGoalsToOnboardingGoals(goals: Goal[]): OnboardingGoals {
  const reverse: Record<Goal, PrimaryGoal> = {
    lose_fat: "fat_loss",
    build_muscle: "muscle_growth",
    athletic_performance: "athletic_performance",
    mobility: "longevity",
    conditioning: "hybrid_fitness",
  };

  const mapped = goals.map((goal) => reverse[goal] ?? "athletic_performance");
  return {
    primary: mapped[0] ?? "athletic_performance",
    secondary: mapped.slice(1),
  };
}

function trainingDaysForAvailableDays(days: 3 | 4 | 5): number[] {
  if (days >= 5) return [1, 2, 3, 4, 5];
  if (days === 4) return [1, 2, 4, 5];
  return [1, 3, 5];
}

export function buildAthleteFromDraft(
  draft: OnboardingDraft,
  baselineLifts: BaselineLift[]
): Athlete {
  const equipmentAccess: Equipment[] = draft.equipmentAccess.includes("bodyweight")
    ? draft.equipmentAccess
    : [...draft.equipmentAccess, "bodyweight"];

  return {
    id: `athlete-${Date.now()}`,
    name: draft.name.trim(),
    age: draft.age,
    heightCm: draft.heightCm,
    weightKg: draft.weightKg,
    trainingAge: draft.trainingAge,
    availableDays: draft.availableDays,
    trainingDays:
      draft.trainingDays.length > 0
        ? [...draft.trainingDays].sort((a, b) => a - b)
        : trainingDaysForAvailableDays(draft.availableDays),
    goals: draft.goals.length > 0 ? draft.goals : ["athletic_performance"],
    injuries: [],
    baselineLifts,
    equipmentAccess,
  };
}

export function toLegacyDraft(input: OnboardingInput): OnboardingDraft {
  const trainingAge = deriveTrainingAge(input.history);
  const availableDays = clampAvailableDays(input.schedule.trainingDays.length);

  return {
    name: input.identity.name,
    age: input.identity.age,
    heightCm: input.identity.heightCm,
    weightKg: input.identity.weightKg,
    trainingAge,
    availableDays,
    trainingDays:
      input.schedule.trainingDays.length > 0
        ? [...input.schedule.trainingDays]
        : trainingDaysForAvailableDays(availableDays),
    goals: mapPrimaryGoalsToAthleteGoals(input.goals),
    equipmentAccess: ensureBodyweight(input.equipment.available),
    competitionPrep: input.sport.seasonPhase === "pre_season" || input.sport.seasonPhase === "in_season",
    competitionType: "general",
    competitionDate: "",
    baselines: {
      ...emptyBaselineRecord(),
      squat: { skipped: input.strength.skipped },
      hinge: { skipped: input.strength.skipped },
      push: { skipped: input.strength.skipped },
      pull: { skipped: input.strength.skipped },
    },
  };
}

function clampAvailableDays(count: number): 3 | 4 | 5 {
  if (count >= 5) return 5;
  if (count >= 4) return 4;
  return 3;
}

function ensureBodyweight(equipment: Equipment[]): Equipment[] {
  return equipment.includes("bodyweight")
    ? equipment
    : [...equipment, "bodyweight"];
}

function deriveTrainingAge(history: OnboardingTrainingHistory): TrainingAge {
  if (history.yearsTraining >= 3 && history.resistanceExperience === "advanced") {
    return "advanced";
  }
  if (history.yearsTraining >= 1 || history.resistanceExperience !== "none") {
    return "intermediate";
  }
  return "beginner";
}

export function mapPrimaryGoalToAthleteGoals(goals: OnboardingGoals): Goal[] {
  const mapped = new Set<Goal>();
  const primary = mapSinglePrimaryGoal(goals.primary);
  mapped.add(primary);
  for (const secondary of goals.secondary) {
    mapped.add(mapSinglePrimaryGoal(secondary));
  }
  return [...mapped];
}

function mapSinglePrimaryGoal(goal: PrimaryGoal): Goal {
  switch (goal) {
    case "muscle_growth":
      return "build_muscle";
    case "fat_loss":
      return "lose_fat";
    case "longevity":
    case "general_health":
    case "return_to_sport":
      return "mobility";
    case "running":
    case "hyrox":
    case "hybrid_fitness":
      return "conditioning";
    case "strength":
    case "athletic_performance":
    default:
      return "athletic_performance";
  }
}

export function mapPrimaryGoalsToAthleteGoals(goals: OnboardingGoals): Goal[] {
  return mapPrimaryGoalToAthleteGoals(goals);
}

export function mapAssessmentPatternToMovement(
  pattern: MovementAssessmentPattern
): MovementPattern {
  const map: Record<MovementAssessmentPattern, MovementPattern> = {
    squat: "squat",
    hinge: "hinge",
    lunge: "lunge",
    push: "push",
    pull: "pull",
    carry: "carry",
    rotation: "rotate",
    balance: "lunge",
    mobility: "mobility",
    jump: "jump",
    landing: "land",
    sprint: "sprint",
    core_control: "brace",
  };
  return map[pattern];
}

export function ratingToProgressionLevel(rating: number): ProgressionLevel {
  const clamped = Math.min(5, Math.max(1, Math.round(rating)));
  return clamped as ProgressionLevel;
}

export function mapInjuryAreaToContraindication(
  area: InjuryArea
): Contraindication {
  return area;
}
