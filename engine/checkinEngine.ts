import type { Athlete } from "../types/athlete";
import type { Equipment } from "../types/exercise";
import type { AthleteLearningProfile } from "../types/learning";
import type { AthleteState, PainArea, PainStatus } from "../types/state";
import type {
  CheckInRecovery,
  CoachMessage,
  DailyAthleteState,
  DailyCheckInContext,
  DailyCheckInInput,
  DailyReadiness,
  FatigueModifier,
  PainModifierResult,
  RecoveryModifier,
  SessionModifier,
  TrainingRecommendation,
} from "../types/checkin";
import { CHECKIN_SCHEMA_VERSION } from "../types/checkin";
import { calculateReadiness, type ReadinessReport } from "./readiness";
import { getActivePainAreas } from "./painAdaptation";

// ─── Utilities ──────────────────────────────────────────────────────────────

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

const PAIN_AREAS: PainArea[] = [
  "shoulder",
  "hip",
  "upperBack",
  "lowerBack",
  "neck",
  "knee",
  "ankle",
];

const PAIN_LABELS: Record<PainArea, string> = {
  shoulder: "shoulder",
  hip: "hip",
  upperBack: "upper back",
  lowerBack: "lower back",
  neck: "neck",
  knee: "knee",
  ankle: "ankle",
};

// ─── Legacy state bridge ────────────────────────────────────────────────────

function buildPainFromCheckIn(recovery: CheckInRecovery): AthleteState["pain"] {
  const pain = Object.fromEntries(
    PAIN_AREAS.map((area) => [area, { hasPain: false, severity: 0 }])
  ) as Record<PainArea, PainStatus>;

  for (const report of recovery.jointPain) {
    pain[report.area] = { ...report.status };
  }

  return pain;
}

/** Map rich check-in → legacy AthleteState for existing pipeline */
export function generateDailyState(
  checkIn: DailyCheckInInput,
  equipmentOverride?: Equipment[]
): AthleteState {
  return {
    sleepHours: checkIn.recovery.sleepHours,
    energy: checkIn.recovery.energy,
    motivation: checkIn.recovery.motivation,
    stress: checkIn.recovery.stress,
    soreness: checkIn.recovery.muscleSoreness,
    availableMinutes: checkIn.lifestyle.availableMinutes,
    pain: buildPainFromCheckIn(checkIn.recovery),
  };
}

// ─── Recovery modifier ──────────────────────────────────────────────────────

export function calculateRecoveryModifier(
  checkIn: DailyCheckInInput,
  context?: DailyCheckInContext
): RecoveryModifier {
  const { recovery, wearables } = checkIn;
  const factors: string[] = [];
  let score = 100;

  if (recovery.sleepHours < 6) {
    const penalty = (6 - recovery.sleepHours) * 12;
    score -= penalty;
    factors.push(`Sleep below 6 hours (${recovery.sleepHours}h)`);
  } else if (recovery.sleepHours >= 8) {
    score += 5;
    factors.push("Solid sleep duration");
  }

  if (recovery.sleepQuality < 5) {
    score -= (5 - recovery.sleepQuality) * 6;
    factors.push("Poor sleep quality");
  } else if (recovery.sleepQuality >= 8) {
    score += 4;
  }

  if (checkIn.lifestyle.hydration < 5) {
    score -= (5 - checkIn.lifestyle.hydration) * 3;
    factors.push("Low hydration");
  }

  const nutrition = checkIn.lifestyle.nutritionQualityYesterday;
  if (nutrition === "poor") {
    score -= 12;
    factors.push("Poor nutrition yesterday");
  } else if (nutrition === "excellent") {
    score += 4;
  }

  if (wearables?.recoveryScore !== undefined) {
    if (wearables.recoveryScore < 40) {
      score -= 15;
      factors.push(`Wearable recovery low (${wearables.recoveryScore})`);
    } else if (wearables.recoveryScore >= 75) {
      score += 8;
      factors.push(`Wearable recovery strong (${wearables.recoveryScore})`);
    }
  }

  if (wearables?.hrv !== undefined && context?.typicalSleepHours) {
    if (wearables.hrv < 30) {
      score -= 8;
      factors.push("HRV below typical range");
    }
  }

  if (recovery.hasIllness) {
    score -= 20 + recovery.illnessSeverity * 4;
    factors.push(
      recovery.illnessSeverity >= 5
        ? "Illness — conservative programming"
        : "Mild illness reported"
    );
  }

  if (checkIn.lifestyle.isTraveling) {
    score -= 8;
    factors.push("Travel day — routine disrupted");
  }

  if (checkIn.lifestyle.workloadToday >= 8) {
    score -= 10;
    factors.push("High non-training workload today");
  }

  const finalScore = clamp(Math.round(score), 0, 100);
  const multiplier = clamp(finalScore / 100, 0.35, 1.1);

  return { score: finalScore, multiplier, factors };
}

// ─── Fatigue modifier ───────────────────────────────────────────────────────

export function calculateFatigueModifier(
  checkIn: DailyCheckInInput,
  context?: DailyCheckInContext
): FatigueModifier {
  const factors: string[] = [];
  let level = 0;

  const soreness = checkIn.recovery.muscleSoreness;
  if (soreness >= 7) {
    level += 35;
    factors.push("High muscle soreness");
  } else if (soreness >= 5) {
    level += 18;
    factors.push("Moderate soreness");
  }

  if (checkIn.recovery.stress >= 8) {
    level += 22;
    factors.push("High life stress");
  } else if (checkIn.recovery.stress >= 6) {
    level += 10;
  }

  if (checkIn.performance.mentalFocus <= 4) {
    level += 15;
    factors.push("Low mental focus");
  }

  if ((context?.lowerBodySessionsLast3 ?? 0) >= 2 && soreness >= 5) {
    level += 20;
    factors.push("Lower-body fatigue accumulated over recent sessions");
  }

  if ((context?.sessionsLast7Days ?? 0) >= 5 && checkIn.recovery.energy <= 5) {
    level += 15;
    factors.push("High weekly frequency with low energy");
  }

  if ((context?.consecutiveLowReadinessDays ?? 0) >= 2) {
    level += 18;
    factors.push("Multiple consecutive low-readiness days");
  }

  const learning = context?.learningProfile;
  if (learning && learning.recovery.fatigueAccumulationRate > 0.65) {
    level += 8;
    factors.push("History suggests slower fatigue dissipation");
  }

  const finalLevel = clamp(Math.round(level), 0, 100);
  const multiplier = clamp(1 - finalLevel / 120, 0.4, 1);

  return { level: finalLevel, multiplier, factors };
}

// ─── Pain modifier ──────────────────────────────────────────────────────────

export function calculatePainModifier(
  checkIn: DailyCheckInInput
): PainModifierResult {
  const state = generateDailyState(checkIn);
  const active = getActivePainAreas(state);
  const factors: string[] = [];

  let score = 100;
  for (const entry of active) {
    score -= entry.severity * 8;
    factors.push(
      `${PAIN_LABELS[entry.area]} pain (${entry.severity}/10)`
    );
  }

  if (checkIn.recovery.hasIllness && checkIn.recovery.illnessSeverity >= 4) {
    score -= 15;
    factors.push("Illness increases systemic caution");
  }

  const finalScore = clamp(Math.round(score), 0, 100);
  const severe = active.some((a) => a.severe);
  const multiplier = severe
    ? clamp(0.35 + finalScore / 200, 0.25, 0.7)
    : clamp(0.55 + finalScore / 180, 0.4, 1);

  return {
    score: finalScore,
    multiplier,
    activeAreas: active.map((a) => a.area),
    severe,
    factors,
  };
}

// ─── Daily readiness ────────────────────────────────────────────────────────

export function calculateDailyReadiness(
  checkIn: DailyCheckInInput,
  context?: DailyCheckInContext
): DailyReadiness {
  const athleteState = generateDailyState(checkIn);
  const legacy = calculateReadiness(athleteState);
  const recoveryMod = calculateRecoveryModifier(checkIn, context);
  const fatigueMod = calculateFatigueModifier(checkIn, context);
  const painMod = calculatePainModifier(checkIn);

  const selfReported = checkIn.performance.readiness;
  const selfScore = selfReported * 10;

  let calculated = legacy.score;
  calculated = Math.round(
    calculated * 0.45 +
      recoveryMod.score * 0.25 +
      (100 - fatigueMod.level) * 0.15 +
      painMod.score * 0.15
  );

  if (checkIn.performance.desireToTrain <= 3) {
    calculated -= 12;
  }
  if (checkIn.performance.confidence <= 4) {
    calculated -= 6;
  }

  const blended = Math.round(calculated * 0.7 + selfScore * 0.3);
  const finalScore = clamp(blended, 0, 100);

  const limitingFactors = [
    ...legacy.limitingFactors,
    ...recoveryMod.factors.filter(
      (f) => !legacy.limitingFactors.some((l) => l.toLowerCase().includes(f.slice(0, 8).toLowerCase()))
    ),
    ...fatigueMod.factors.slice(0, 2),
    ...painMod.factors.slice(0, 3),
  ];

  const uniqueFactors = [...new Set(limitingFactors)].slice(0, 8);

  return {
    score: finalScore,
    tier: finalScore >= 75 ? "green" : finalScore >= 55 ? "amber" : "red",
    selfReported,
    calculated: finalScore,
    limitingFactors: uniqueFactors,
  };
}

// ─── Session modifier ─────────────────────────────────────────────────────────

export function calculateSessionModifier(
  checkIn: DailyCheckInInput,
  readiness: DailyReadiness,
  recoveryMod: RecoveryModifier,
  fatigueMod: FatigueModifier,
  painMod: PainModifierResult,
  recommendation: TrainingRecommendation
): SessionModifier {
  const base: SessionModifier = {
    volumeMultiplier: 1,
    intensityMultiplier: 1,
    accessoryMultiplier: 1,
    conditioningMultiplier: 1,
    blueprintConfidenceDelta: 0,
    blueprintDowngrade: false,
    mobilityEmphasis: false,
    recoveryEmphasis: false,
    debtWeightMultiplier: 1,
    preferZone2: false,
    allowPowerWork: true,
    allowSprintWork: true,
    prescriptionRpeDelta: 0,
    movementPriorityBias: {},
  };

  base.volumeMultiplier = clamp(
    recoveryMod.multiplier * fatigueMod.multiplier * painMod.multiplier,
    0.35,
    1.1
  );
  base.intensityMultiplier = clamp(
    recoveryMod.multiplier * 0.6 + painMod.multiplier * 0.4,
    0.4,
    1.05
  );

  if (readiness.tier === "amber") {
    base.accessoryMultiplier = 0.75;
    base.prescriptionRpeDelta = -0.5;
    base.blueprintConfidenceDelta = -0.08;
  }

  if (readiness.tier === "red") {
    base.accessoryMultiplier = 0.5;
    base.conditioningMultiplier = 0.6;
    base.prescriptionRpeDelta = -1;
    base.blueprintConfidenceDelta = -0.15;
    base.allowPowerWork = false;
    base.allowSprintWork = false;
    base.maxDifficultyCap = 3;
    base.recoveryEmphasis = true;
    base.movementPriorityBias.recovery = 25;
    base.movementPriorityBias.mobility = 20;
  }

  if (painMod.severe) {
    base.intensityMultiplier = Math.min(base.intensityMultiplier, 0.65);
    base.allowPowerWork = false;
    base.allowSprintWork = false;
    base.maxDifficultyCap = 2;
    base.debtWeightMultiplier = 0.85;
  }

  if (checkIn.recovery.muscleSoreness >= 7) {
    base.allowPowerWork = false;
    base.conditioningMultiplier *= 0.8;
  }

  if (checkIn.recovery.sleepHours < 6 || checkIn.recovery.sleepQuality < 5) {
    base.accessoryMultiplier *= 0.8;
  }

  if (checkIn.lifestyle.availableMinutes < 45) {
    base.volumeMultiplier *= 0.85;
    base.accessoryMultiplier *= 0.7;
  }

  if (checkIn.lifestyle.isTraveling) {
    base.blueprintConfidenceDelta -= 0.05;
    base.debtWeightMultiplier = 0.9;
  }

  switch (recommendation) {
    case "proceed_as_planned":
      break;
    case "reduce_volume":
      base.volumeMultiplier *= 0.8;
      base.accessoryMultiplier *= 0.75;
      break;
    case "reduce_intensity":
      base.intensityMultiplier *= 0.8;
      base.prescriptionRpeDelta -= 1;
      break;
    case "maintain_intensity_reduce_accessories":
      base.accessoryMultiplier = 0.4;
      base.conditioningMultiplier *= 0.7;
      break;
    case "mobility_emphasis":
      base.mobilityEmphasis = true;
      base.movementPriorityBias.mobility = 40;
      base.volumeMultiplier *= 0.75;
      base.allowPowerWork = false;
      break;
    case "recovery_session":
      base.recoveryEmphasis = true;
      base.volumeMultiplier = 0.55;
      base.intensityMultiplier = 0.5;
      base.accessoryMultiplier = 0.3;
      base.allowPowerWork = false;
      base.allowSprintWork = false;
      base.movementPriorityBias.recovery = 50;
      base.movementPriorityBias.mobility = 30;
      break;
    case "zone2_session":
      base.preferZone2 = true;
      base.conditioningMultiplier = 1;
      base.volumeMultiplier = 0.6;
      base.intensityMultiplier = 0.55;
      base.allowPowerWork = false;
      base.movementPriorityBias.conditioning = 45;
      break;
    case "walk_only":
      base.volumeMultiplier = 0.3;
      base.intensityMultiplier = 0.3;
      base.allowPowerWork = false;
      base.allowSprintWork = false;
      base.preferZone2 = true;
      break;
    case "rest_day":
      base.volumeMultiplier = 0;
      base.intensityMultiplier = 0;
      break;
    case "blueprint_downgrade":
      base.blueprintDowngrade = true;
      base.blueprintConfidenceDelta -= 0.2;
      base.intensityMultiplier *= 0.75;
      base.allowPowerWork = false;
      break;
  }

  if (readiness.tier === "green" && fatigueMod.level < 25 && painMod.score >= 85) {
    base.prescriptionRpeDelta += 0.5;
    base.blueprintConfidenceDelta += 0.05;
  }

  return base;
}

// ─── Training recommendation ────────────────────────────────────────────────

export function recommendTrainingOption(
  checkIn: DailyCheckInInput,
  readiness: DailyReadiness,
  recoveryMod: RecoveryModifier,
  fatigueMod: FatigueModifier,
  painMod: PainModifierResult,
  context?: DailyCheckInContext
): TrainingRecommendation {
  if (checkIn.recovery.hasIllness && checkIn.recovery.illnessSeverity >= 7) {
    return "rest_day";
  }

  if (checkIn.performance.desireToTrain <= 2 && readiness.score < 40) {
    return "rest_day";
  }

  if (painMod.severe && readiness.tier === "red") {
    return "recovery_session";
  }

  if (readiness.score < 35) {
    return checkIn.performance.desireToTrain >= 5 ? "walk_only" : "rest_day";
  }

  if (readiness.tier === "red") {
    if (painMod.activeAreas.length > 0) return "mobility_emphasis";
    if (fatigueMod.level >= 60) return "zone2_session";
    return "recovery_session";
  }

  if (
    painMod.severe ||
    (painMod.activeAreas.length >= 2 && readiness.tier === "amber")
  ) {
    return "mobility_emphasis";
  }

  if (
    readiness.tier === "amber" &&
    (context?.lowerBodySessionsLast3 ?? 0) >= 2 &&
    checkIn.recovery.muscleSoreness >= 6
  ) {
    return "maintain_intensity_reduce_accessories";
  }

  if (readiness.tier === "amber") {
    if (fatigueMod.level >= 50) return "reduce_volume";
    if (checkIn.recovery.sleepHours < 6) {
      return "maintain_intensity_reduce_accessories";
    }
    return "reduce_volume";
  }

  if (
    readiness.tier === "green" &&
    fatigueMod.level >= 40 &&
    checkIn.recovery.muscleSoreness >= 6
  ) {
    return "reduce_volume";
  }

  if (
    readiness.tier === "green" &&
    readiness.score >= 85 &&
    painMod.score >= 90 &&
    fatigueMod.level < 20
  ) {
    return "proceed_as_planned";
  }

  if (
    (context?.consecutiveLowReadinessDays ?? 0) >= 3 &&
    readiness.tier !== "green"
  ) {
    return "blueprint_downgrade";
  }

  return readiness.tier === "green" ? "proceed_as_planned" : "reduce_volume";
}

// ─── Coach message ──────────────────────────────────────────────────────────

export function generateCoachMessage(
  checkIn: DailyCheckInInput,
  readiness: DailyReadiness,
  recommendation: TrainingRecommendation,
  recoveryMod: RecoveryModifier,
  fatigueMod: FatigueModifier,
  painMod: PainModifierResult,
  sessionMod: SessionModifier,
  context?: DailyCheckInContext
): CoachMessage {
  const reasons: string[] = [];
  const athleteName = context?.athlete?.name ?? "Athlete";

  const headline = buildHeadline(recommendation, readiness);
  const bodyParts: string[] = [];

  if (recommendation === "proceed_as_planned" && readiness.tier === "green") {
    bodyParts.push(
      "Everything points toward a high-readiness day. This is a good opportunity to push your primary lift."
    );
    reasons.push(`Readiness ${readiness.score}/100 (${readiness.tier})`);
  }

  if (
    recommendation === "maintain_intensity_reduce_accessories" ||
    (checkIn.recovery.sleepHours < 6 && recommendation !== "rest_day")
  ) {
    bodyParts.push(
      "You're recovering well enough for primary work. We'll keep the main strength focus but slightly reduce accessory volume because your sleep was below average."
    );
    reasons.push(`Sleep ${checkIn.recovery.sleepHours}h`);
    if (checkIn.recovery.sleepQuality < 6) {
      reasons.push(`Sleep quality ${checkIn.recovery.sleepQuality}/10`);
    }
  }

  if (
    (context?.lowerBodySessionsLast3 ?? 0) >= 2 &&
    checkIn.recovery.muscleSoreness >= 5
  ) {
    bodyParts.push(
      "You've accumulated significant lower-body fatigue over the last few sessions. Today we'll preserve movement quality while reducing joint stress."
    );
    reasons.push("Recent lower-body training load");
    reasons.push(`Soreness ${checkIn.recovery.muscleSoreness}/10`);
  }

  if (painMod.activeAreas.length > 0 && recommendation !== "rest_day") {
    const areas = painMod.activeAreas.map((a) => PAIN_LABELS[a]).join(", ");
    bodyParts.push(
      `${areas} pain reported — exercises and loads will adapt. Pain overrides preference; the mission continues with modifications.`
    );
    reasons.push(...painMod.factors.slice(0, 2));
  }

  if (recommendation === "mobility_emphasis") {
    bodyParts.push(
      "Today prioritises joint capacity and movement quality over load. This protects the trajectory while still moving you forward."
    );
    reasons.push("Pain or readiness warrants mobility emphasis");
  }

  if (recommendation === "recovery_session") {
    bodyParts.push(
      "Readiness is low — we'll keep you moving with blood flow, mobility, and light tissue work. Adaptation happens when you recover, not when you grind."
    );
    reasons.push(`Readiness ${readiness.score}/100`);
  }

  if (recommendation === "zone2_session") {
    bodyParts.push(
      "Aerobic work at conversational pace supports recovery without adding joint stress. Engine building without beating up tissues."
    );
    reasons.push("Fatigue elevated — Zone 2 supports recovery");
  }

  if (recommendation === "rest_day") {
    bodyParts.push(
      "Today is a rest day. Full recovery is training — come back when sleep, energy, and desire align."
    );
    if (checkIn.recovery.hasIllness) reasons.push("Illness reported");
    if (checkIn.performance.desireToTrain <= 2) {
      reasons.push("Very low desire to train");
    }
  }

  if (recommendation === "blueprint_downgrade") {
    bodyParts.push(
      "Sustained low readiness suggests a temporary strategy downgrade. We'll protect consistency over ambition until recovery rebounds."
    );
    reasons.push("Multiple low-readiness days");
  }

  if (recommendation === "reduce_volume") {
    bodyParts.push(
      "We'll trim volume while keeping movement quality high. Same direction, smaller dose."
    );
    reasons.push(...fatigueMod.factors.slice(0, 2));
  }

  if (checkIn.lifestyle.availableMinutes < 45) {
    bodyParts.push(
      `You have ${checkIn.lifestyle.availableMinutes} minutes — session density will compress to fit quality work in the time available.`
    );
    reasons.push("Limited training time");
  }

  if (sessionMod.allowPowerWork === false && recommendation !== "rest_day") {
    reasons.push("Power and sprint work deferred — freshness required");
  }

  if (bodyParts.length === 0) {
    bodyParts.push(
      `${athleteName}, today's plan adapts to how you're presenting. Readiness is ${readiness.score}/100.`
    );
    reasons.push(...readiness.limitingFactors.slice(0, 3));
  }

  const learning = context?.learningProfile;
  if (learning?.insights.some((i) => i.active && i.category === "recovery")) {
    const insight = learning.insights.find((i) => i.active && i.category === "recovery");
    if (insight) {
      bodyParts.push(insight.message);
      reasons.push("Learning profile recovery insight");
    }
  }

  const body = bodyParts.join(" ");
  const fullText = [headline, "", body].join("\n");

  return { headline, body, reasons: [...new Set(reasons)], fullText };
}

function buildHeadline(
  recommendation: TrainingRecommendation,
  readiness: DailyReadiness
): string {
  const labels: Record<TrainingRecommendation, string> = {
    proceed_as_planned: "Proceed as planned",
    reduce_volume: "Reduce volume today",
    reduce_intensity: "Reduce intensity today",
    maintain_intensity_reduce_accessories:
      "Keep primary work, trim accessories",
    mobility_emphasis: "Mobility and joint capacity focus",
    recovery_session: "Recovery-focused session",
    zone2_session: "Zone 2 aerobic session",
    walk_only: "Light movement only",
    rest_day: "Rest day recommended",
    blueprint_downgrade: "Temporary strategy downgrade",
  };

  return `${labels[recommendation]} — readiness ${readiness.score}/100 (${readiness.tier}).`;
}

// ─── Apply modifier to legacy readiness ─────────────────────────────────────

/** Adjust ReadinessReport for downstream engines using session modifier */
export function applyModifierToReadiness(
  readiness: DailyReadiness,
  sessionMod: SessionModifier
): ReadinessReport {
  let score = readiness.score;
  score += sessionMod.blueprintConfidenceDelta * 20;
  score = clamp(Math.round(score), 0, 100);

  return {
    score,
    status: score >= 75 ? "green" : score >= 55 ? "amber" : "red",
    limitingFactors: readiness.limitingFactors,
  };
}

// ─── Complete check-in ────────────────────────────────────────────────────────

export function completeDailyCheckIn(
  checkIn: DailyCheckInInput,
  context?: DailyCheckInContext
): DailyAthleteState {
  const athleteState = generateDailyState(
    checkIn,
    checkIn.lifestyle.availableEquipment
  );
  const overallReadiness = calculateDailyReadiness(checkIn, context);
  const recoveryModifier = calculateRecoveryModifier(checkIn, context);
  const fatigueModifier = calculateFatigueModifier(checkIn, context);
  const painModifier = calculatePainModifier(checkIn);

  const trainingRecommendation = recommendTrainingOption(
    checkIn,
    overallReadiness,
    recoveryModifier,
    fatigueModifier,
    painModifier,
    context
  );

  const sessionModifier = calculateSessionModifier(
    checkIn,
    overallReadiness,
    recoveryModifier,
    fatigueModifier,
    painModifier,
    trainingRecommendation
  );

  const coachMessage = generateCoachMessage(
    checkIn,
    overallReadiness,
    trainingRecommendation,
    recoveryModifier,
    fatigueModifier,
    painModifier,
    sessionModifier,
    context
  );

  return {
    version: CHECKIN_SCHEMA_VERSION,
    date: checkIn.date,
    checkIn,
    athleteState,
    overallReadiness,
    fatigueLevel: fatigueModifier.level,
    recoveryScore: recoveryModifier.score,
    painScore: painModifier.score,
    recoveryModifier,
    fatigueModifier,
    painModifier,
    sessionModifier,
    trainingRecommendation,
    coachMessage,
  };
}

/** Resolve effective equipment for today (travel/minimal overrides) */
export function resolveTodayEquipment(
  checkIn: DailyCheckInInput,
  athlete?: Athlete
): Equipment[] {
  const today = checkIn.lifestyle.availableEquipment;
  if (today.length > 0 && !today.every((e) => e === "bodyweight")) {
    return today.includes("bodyweight")
      ? today
      : [...today, "bodyweight"];
  }
  if (athlete?.equipmentAccess?.length) {
    return athlete.equipmentAccess;
  }
  return ["bodyweight"];
}
