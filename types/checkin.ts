import type { Athlete } from "./athlete";
import type { Equipment } from "./exercise";
import type { AthleteLearningProfile } from "./learning";
import type { PainArea, PainStatus } from "./state";

export const CHECKIN_SCHEMA_VERSION = 1;

// ─── Input sections ─────────────────────────────────────────────────────────

export type JointPainReport = {
  area: PainArea;
  status: PainStatus;
};

export type CheckInRecovery = {
  sleepHours: number;
  /** 1–10 */
  sleepQuality: number;
  /** 1–10 */
  energy: number;
  /** 1–10 — higher = more stress */
  stress: number;
  /** 1–10 */
  motivation: number;
  /** 1–10 */
  muscleSoreness: number;
  jointPain: JointPainReport[];
  hasIllness: boolean;
  /** 0–10 when hasIllness */
  illnessSeverity: number;
};

export type CheckInPerformance = {
  /** Self-reported readiness 1–10 */
  readiness: number;
  /** 1–10 */
  confidence: number;
  /** 1–10 */
  desireToTrain: number;
  /** 1–10 */
  mentalFocus: number;
};

export type NutritionQuality =
  | "poor"
  | "fair"
  | "good"
  | "excellent"
  | "unknown";

export type CheckInLifestyle = {
  availableMinutes: number;
  availableEquipment: Equipment[];
  isTraveling: boolean;
  /** 1–10 — mental/physical work demand today */
  workloadToday: number;
  nutritionQualityYesterday: NutritionQuality;
  /** 1–10 */
  hydration: number;
};

export type CheckInWearables = {
  hrv?: number;
  restingHeartRate?: number;
  /** 0–100 vendor recovery score */
  recoveryScore?: number;
};

export type DailyCheckInInput = {
  version: number;
  date: string;
  recovery: CheckInRecovery;
  performance: CheckInPerformance;
  lifestyle: CheckInLifestyle;
  wearables?: CheckInWearables;
  notes?: string;
};

export type DailyCheckInContext = {
  athlete?: Athlete;
  learningProfile?: AthleteLearningProfile;
  /** Sessions in last 7 days */
  sessionsLast7Days?: number;
  /** Lower-body dominant sessions in last 3 days */
  lowerBodySessionsLast3?: number;
  /** Consecutive days with readiness < 60 */
  consecutiveLowReadinessDays?: number;
  /** Average sleep from learning profile observations */
  typicalSleepHours?: number;
};

// ─── Training recommendation ────────────────────────────────────────────────

export type TrainingRecommendation =
  | "proceed_as_planned"
  | "reduce_volume"
  | "reduce_intensity"
  | "maintain_intensity_reduce_accessories"
  | "mobility_emphasis"
  | "recovery_session"
  | "zone2_session"
  | "walk_only"
  | "rest_day"
  | "blueprint_downgrade";

export type ReadinessTier = "green" | "amber" | "red";

// ─── Modifiers (downstream engine knobs) ────────────────────────────────────

export type RecoveryModifier = {
  score: number;
  multiplier: number;
  factors: string[];
};

export type FatigueModifier = {
  level: number;
  multiplier: number;
  factors: string[];
};

export type PainModifierResult = {
  score: number;
  multiplier: number;
  activeAreas: PainArea[];
  severe: boolean;
  factors: string[];
};

/** Coaching adjustments applied before Session Builder */
export type SessionModifier = {
  volumeMultiplier: number;
  intensityMultiplier: number;
  accessoryMultiplier: number;
  conditioningMultiplier: number;
  blueprintConfidenceDelta: number;
  blueprintDowngrade: boolean;
  mobilityEmphasis: boolean;
  recoveryEmphasis: boolean;
  debtWeightMultiplier: number;
  preferZone2: boolean;
  allowPowerWork: boolean;
  allowSprintWork: boolean;
  prescriptionRpeDelta: number;
  maxDifficultyCap?: number;
  movementPriorityBias: Partial<
    Record<"mobility" | "recovery" | "conditioning" | "strength" | "power", number>
  >;
};

// ─── Output ─────────────────────────────────────────────────────────────────

export type DailyReadiness = {
  score: number;
  tier: ReadinessTier;
  selfReported: number;
  calculated: number;
  limitingFactors: string[];
};

export type CoachMessage = {
  headline: string;
  body: string;
  reasons: string[];
  fullText: string;
};

/** Rich daily state — true entry point before session pipeline */
export type DailyAthleteState = {
  version: number;
  date: string;
  checkIn: DailyCheckInInput;
  /** Legacy-compatible state for existing engines */
  athleteState: import("./state").AthleteState;
  overallReadiness: DailyReadiness;
  fatigueLevel: number;
  recoveryScore: number;
  painScore: number;
  recoveryModifier: RecoveryModifier;
  fatigueModifier: FatigueModifier;
  painModifier: PainModifierResult;
  sessionModifier: SessionModifier;
  trainingRecommendation: TrainingRecommendation;
  coachMessage: CoachMessage;
};

// ─── Form metadata ──────────────────────────────────────────────────────────

export type CheckInFieldMeta = {
  id: string;
  label: string;
  whyItMatters: string;
  section: "recovery" | "performance" | "lifestyle" | "wearables";
  required: boolean;
};

export const CHECKIN_FIELDS: CheckInFieldMeta[] = [
  {
    id: "sleepHours",
    label: "Sleep duration",
    whyItMatters: "Sleep is the primary recovery input — it shapes readiness and volume tolerance.",
    section: "recovery",
    required: true,
  },
  {
    id: "sleepQuality",
    label: "Sleep quality",
    whyItMatters: "Hours alone miss restless sleep — quality modulates fatigue independently.",
    section: "recovery",
    required: true,
  },
  {
    id: "energy",
    label: "Energy",
    whyItMatters: "Available output today — low energy reduces volume before cancelling the mission.",
    section: "recovery",
    required: true,
  },
  {
    id: "jointPain",
    label: "Joint pain",
    whyItMatters: "Pain overrides preference — exercises and loads adapt around irritable areas.",
    section: "recovery",
    required: true,
  },
  {
    id: "readiness",
    label: "How ready do you feel?",
    whyItMatters: "Your perception calibrates the algorithm — ATHLETE listens when you feel off.",
    section: "performance",
    required: true,
  },
  {
    id: "desireToTrain",
    label: "Desire to train",
    whyItMatters: "Consistency matters — low desire may mean shorter sessions, not skipped days.",
    section: "performance",
    required: true,
  },
  {
    id: "availableMinutes",
    label: "Time available",
    whyItMatters: "Session density adapts — quality work fits the time you actually have.",
    section: "lifestyle",
    required: true,
  },
];

const PAIN_AREAS: PainArea[] = [
  "shoulder",
  "hip",
  "upperBack",
  "lowerBack",
  "neck",
  "knee",
  "ankle",
];

export function createEmptyPainState(): Record<PainArea, PainStatus> {
  return Object.fromEntries(
    PAIN_AREAS.map((area) => [area, { hasPain: false, severity: 0 }])
  ) as Record<PainArea, PainStatus>;
}

export function createEmptyDailyCheckIn(
  date = new Date().toISOString().slice(0, 10)
): DailyCheckInInput {
  return {
    version: CHECKIN_SCHEMA_VERSION,
    date,
    recovery: {
      sleepHours: 7,
      sleepQuality: 7,
      energy: 7,
      stress: 4,
      motivation: 7,
      muscleSoreness: 3,
      jointPain: PAIN_AREAS.map((area) => ({
        area,
        status: { hasPain: false, severity: 0 },
      })),
      hasIllness: false,
      illnessSeverity: 0,
    },
    performance: {
      readiness: 7,
      confidence: 7,
      desireToTrain: 7,
      mentalFocus: 7,
    },
    lifestyle: {
      availableMinutes: 60,
      availableEquipment: ["bodyweight"],
      isTraveling: false,
      workloadToday: 5,
      nutritionQualityYesterday: "good",
      hydration: 7,
    },
  };
}

export function isDailyCheckInValid(input: DailyCheckInInput): boolean {
  return (
    input.recovery.sleepHours > 0 &&
    input.lifestyle.availableMinutes > 0 &&
    input.performance.desireToTrain >= 1
  );
}
