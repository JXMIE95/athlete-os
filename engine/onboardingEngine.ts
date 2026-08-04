import { buildWeeklyObjectivesFromGoals } from "./objectivePlanner";
import { WEEKLY_OBJECTIVES } from "../data/objectives";
import type { Athlete, BaselineLift, Goal, Injury, TrainingAge } from "../types/athlete";
import type { AthleteProgress } from "../types/athleteProgress";
import type {
  BlueprintAssignment,
  BlueprintDecisionInput,
  BlueprintSport,
  MovementQualityAssessment,
} from "../types/blueprint";
import type { Contraindication } from "../types/exercise";
import type { AthleteLearningProfile, ConditioningStyle } from "../types/learning";
import type {
  MovementAssessment,
  MovementPattern,
  ProgressionLevel,
} from "../types/movement";
import type { AthleteState, PainArea, PainStatus } from "../types/state";
import type {
  AssessmentScheduleItem,
  CoachSummary,
  CoachingPriority,
  ExperienceLevel,
  OnboardingConditioningAssessment,
  OnboardingGoals,
  OnboardingInput,
  OnboardingMovementProfile,
  OnboardingResult,
  OnboardingStrengthAssessment,
  OnboardingTrainingHistory,
  PatternQualityRating,
  PrimaryGoal,
  ReadinessBaseline,
  StrengthBand,
} from "../types/onboarding";
import {
  mapAssessmentPatternToMovement,
  mapPrimaryGoalToAthleteGoals,
  mapPrimaryGoalsToAthleteGoals,
  ONBOARDING_SCHEMA_VERSION,
  ratingToProgressionLevel,
} from "../types/onboarding";
import type { TrainingDebtSnapshot } from "../types/trainingDebt";
import type { TrainingObjective } from "../types/objectives";
import {
  buildBlueprintDecisionInput,
  selectBlueprint,
} from "./blueprintEngine";
import { createDefaultLearningProfile } from "./learningEngine";
import { calculateReadiness } from "./readiness";
import { calculateTrainingDebt } from "./trainingDebtEngine";
import {
  buildBaselineLifts,
  getBaselineTestsForEquipment,
} from "./baselineSelection";
import { STARTER_WEEK_EXERCISES } from "../data/exercises/goldStandard";
import type { StarterProgram, StarterProgressionHint } from "../types/onboarding";

// ─── Utilities ──────────────────────────────────────────────────────────────

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function clampAvailableDays(count: number): 3 | 4 | 5 {
  if (count >= 5) return 5;
  if (count >= 4) return 4;
  return 3;
}

function ensureBodyweight<T extends string>(equipment: T[]): T[] {
  return equipment.includes("bodyweight" as T)
    ? equipment
    : [...equipment, "bodyweight" as T];
}

function experienceScore(level: ExperienceLevel): number {
  switch (level) {
    case "none":
      return 0;
    case "beginner":
      return 1;
    case "intermediate":
      return 2;
    case "advanced":
      return 3;
    default:
      return 1;
  }
}

function strengthBandScore(band: StrengthBand | number): number {
  if (typeof band === "number") return clamp(band, 0, 10);
  switch (band) {
    case "none":
      return 0;
    case "beginner":
      return 2;
    case "intermediate":
      return 5;
    case "advanced":
      return 7;
    case "elite":
      return 9;
    default:
      return 3;
  }
}

const PATTERN_LABELS: Record<string, string> = {
  squat: "Squat pattern",
  hinge: "Hinge / posterior chain",
  lunge: "Single-leg strength",
  push: "Upper push",
  pull: "Upper pull",
  carry: "Loaded carries",
  rotate: "Rotation",
  balance: "Balance",
  mobility: "Mobility",
  jump: "Jump / power",
  land: "Landing mechanics",
  sprint: "Sprint / locomotion",
  brace: "Core control",
};

const BLUEPRINT_LABELS: Record<string, string> = {
  "athletic-foundation": "Athletic Foundation",
  strength: "Strength",
  hypertrophy: "Hypertrophy",
  hybrid: "Hybrid",
  performance: "Performance",
  running: "Running",
  hyrox: "Hyrox",
  "fat-loss": "Fat Loss",
  longevity: "Longevity",
  "return-to-sport": "Return to Sport",
};

// ─── Training age ───────────────────────────────────────────────────────────

export function deriveTrainingAge(history: OnboardingTrainingHistory): TrainingAge {
  const resistance = experienceScore(history.resistanceExperience);
  const years = history.yearsTraining;

  if (years >= 4 && resistance >= 3) return "advanced";
  if (years >= 2 || resistance >= 2 || history.longestConsistentMonths >= 12) {
    return "intermediate";
  }
  return "beginner";
}

// ─── Athlete profile ────────────────────────────────────────────────────────

export function generateInitialAthleteProfile(
  input: OnboardingInput,
  athleteId?: string
): Athlete {
  const trainingAge = deriveTrainingAge(input.history);
  const availableDays = clampAvailableDays(input.schedule.trainingDays.length);
  const goals = mapPrimaryGoalToAthleteGoals(input.goals);
  const equipmentAccess = ensureBodyweight(input.equipment.available);

  const injuries: Injury[] = [
    ...input.medical.pastInjuries,
    ...input.medical.currentPain.map((p) => ({
      area: p.area as Injury["area"],
      severity: p.severity,
      notes: p.notes,
    })),
  ];

  const baselineLifts = buildBaselineLiftsFromOnboarding(input);

  return {
    id: athleteId ?? `athlete-${Date.now()}`,
    name: input.identity.name.trim(),
    age: input.identity.age,
    heightCm: input.identity.heightCm,
    weightKg: input.identity.weightKg,
    trainingAge,
    availableDays,
    trainingDays:
      input.schedule.trainingDays.length > 0
        ? [...input.schedule.trainingDays].sort((a, b) => a - b)
        : [1, 3, 5],
    goals: goals.length > 0 ? goals : (["athletic_performance"] as Goal[]),
    injuries,
    baselineLifts,
    equipmentAccess,
  };
}

function buildBaselineLiftsFromOnboarding(input: OnboardingInput): BaselineLift[] {
  if (input.strength.skipped) return [];

  const tests = getBaselineTestsForEquipment(input.equipment.available);
  const weightKg = input.identity.weightKg;
  const strength = input.strength;

  const squatValue = estimateLoadKg(strength.squatStrength, weightKg, 1.0);
  const hingeValue = estimateLoadKg(strength.deadliftStrength, weightKg, 1.2);
  const pushValue = estimatePushLoad(strength.pushUpAbility, weightKg);
  const pullValue = estimatePullLoad(strength.pullUpAbility, weightKg);

  const values: Record<string, { value?: number; skipped: boolean }> = {
    squat: { value: squatValue, skipped: squatValue <= 0 },
    hinge: { value: hingeValue, skipped: hingeValue <= 0 },
    push: { value: pushValue, skipped: pushValue <= 0 },
    pull: { value: pullValue, skipped: pullValue <= 0 },
  };

  return buildBaselineLifts(tests, values);
}

function estimateLoadKg(
  band: StrengthBand | number,
  bodyweightKg: number,
  multiplier: number
): number {
  const score = strengthBandScore(band);
  if (score <= 0) return 0;
  return Math.round(bodyweightKg * multiplier * (0.4 + score * 0.12));
}

function estimatePushLoad(
  band: StrengthBand | number,
  bodyweightKg: number
): number {
  if (typeof band === "number") return band;
  if (band === "none") return 0;
  const score = strengthBandScore(band);
  return Math.round(bodyweightKg * 0.35 * (0.3 + score * 0.1));
}

function estimatePullLoad(
  band: StrengthBand | number,
  _bodyweightKg: number
): number {
  if (typeof band === "number") return band;
  if (band === "none") return 0;
  return strengthBandScore(band) * 2;
}

// ─── Athlete state from onboarding ──────────────────────────────────────────

export function buildInitialAthleteState(input: OnboardingInput): AthleteState {
  const pain = buildPainState(input);

  return {
    sleepHours: input.lifestyle.sleepHours,
    energy: clamp(10 - Math.floor(input.lifestyle.stress / 2), 3, 9),
    motivation: input.mindset.motivation,
    stress: input.lifestyle.stress,
    soreness: input.medical.currentPain.length > 0 ? 5 : 3,
    availableMinutes: input.schedule.preferredSessionMinutes,
    pain,
  };
}

function buildPainState(input: OnboardingInput): AthleteState["pain"] {
  const empty: PainStatus = { hasPain: false, severity: 0 };
  const pain: Record<PainArea, PainStatus> = {
    shoulder: { ...empty },
    hip: { ...empty },
    upperBack: { ...empty },
    lowerBack: { ...empty },
    neck: { ...empty },
    knee: { ...empty },
    ankle: { ...empty },
  };

  const areaMap: Partial<Record<Contraindication, PainArea>> = {
    shoulder: "shoulder",
    hip: "hip",
    lower_back: "lowerBack",
    knee: "knee",
    ankle: "ankle",
  };

  for (const report of input.medical.currentPain) {
    const area = areaMap[report.area];
    if (!area) continue;
    pain[area] = {
      hasPain: report.severity > 0,
      severity: report.severity,
    };
  }

  for (const injury of input.medical.pastInjuries) {
    const area = areaMap[injury.area];
    if (!area || pain[area].hasPain) continue;
    if (injury.severity >= 3) {
      pain[area] = { hasPain: true, severity: Math.min(injury.severity, 6) };
    }
  }

  return pain;
}

// ─── Movement scores ────────────────────────────────────────────────────────

function patternRating(
  patterns: PatternQualityRating[],
  pattern: string
): number | undefined {
  const entry = patterns.find((p) => p.pattern === pattern);
  if (!entry || entry.mode === "skipped" || entry.rating === undefined) {
    return undefined;
  }
  return entry.rating;
}

function inferRatingFromHistory(
  history: OnboardingTrainingHistory,
  pattern: string
): number {
  const base = 2 + experienceScore(history.resistanceExperience);
  if (pattern === "sprint" || pattern === "jump" || pattern === "landing") {
    return clamp(
      base + experienceScore(history.plyometricsExperience) - 1,
      1,
      4
    );
  }
  if (pattern === "mobility") {
    return clamp(base, 1, 4);
  }
  return clamp(base, 1, 5);
}

export function calculateInitialMovementScores(
  input: OnboardingInput
): OnboardingMovementProfile {
  const assessments: MovementAssessment[] = [];
  const ratedPatterns: Array<{ pattern: MovementPattern; rating: number }> = [];

  for (const entry of input.movement.patterns) {
    let rating = entry.rating;
    if (entry.mode === "skipped" || rating === undefined) {
      rating = inferRatingFromHistory(input.history, entry.pattern);
    }

    const movementPattern = mapAssessmentPatternToMovement(entry.pattern);
    const progressionLevel = ratingToProgressionLevel(rating);
    const painSeverity = entry.painSeverity ?? 0;

    const qualityScore = clamp(rating * 2, 2, 10);
    assessments.push({
      pattern: movementPattern,
      progressionLevel,
      quality: {
        control: qualityScore,
        position: qualityScore,
        range_of_motion: entry.pattern === "mobility" ? qualityScore + 1 : qualityScore,
        pain_free: painSeverity > 0 ? 10 - painSeverity : 8,
        repeatability: qualityScore,
        stability:
          entry.pattern === "balance" || entry.pattern === "core_control"
            ? qualityScore + 1
            : qualityScore,
      },
      painSeverity,
    });

    ratedPatterns.push({ pattern: movementPattern, rating });
  }

  const scores = ratedPatterns.map((p) => p.rating);
  const overallScore =
    scores.length > 0
      ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 20) / 10
      : 5;

  const overallPass = overallScore >= 6;
  const jointCapacityPass =
    (patternRating(input.movement.patterns, "squat") ?? 3) >= 3 &&
    (patternRating(input.movement.patterns, "hinge") ?? 3) >= 3 &&
    input.medical.currentPain.every((p) => p.severity < 5);

  const strengths: string[] = [];
  const opportunities: string[] = [];

  for (const { pattern, rating } of ratedPatterns) {
    const label = PATTERN_LABELS[pattern] ?? pattern;
    if (rating >= 4) strengths.push(label);
    if (rating <= 2) opportunities.push(`Improve ${label.toLowerCase()}`);
  }

  if (input.strength.pullUpAbility === "none" || input.strength.pullUpAbility === "beginner") {
    opportunities.push("Build upper-body pulling strength");
  }
  if (strengthBandScore(input.strength.squatStrength) <= 3) {
    opportunities.push("Develop squat pattern strength");
  }
  if (experienceScore(input.history.plyometricsExperience) <= 1) {
    opportunities.push("Introduce sprint and jump capacity gradually");
  }
  if (patternRating(input.movement.patterns, "mobility") !== undefined &&
      (patternRating(input.movement.patterns, "mobility") ?? 5) <= 2) {
    opportunities.push("Increase usable mobility and joint capacity");
  }

  if (input.mindset.consistency >= 7) strengths.push("Consistency mindset");
  if (input.lifestyle.sleepHours >= 7) strengths.push("Recovery habits");
  if (strengthBandScore(input.strength.pullUpAbility) >= 6) {
    strengths.push("Upper-body pulling");
  }
  if (strengthBandScore(input.strength.deadliftStrength) >= 6) {
    strengths.push("Posterior-chain strength");
  }

  return {
    assessments,
    overallScore,
    overallPass,
    jointCapacityPass,
    strengths: [...new Set(strengths)].slice(0, 5),
    opportunities: [...new Set(opportunities)].slice(0, 5),
  };
}

// ─── Blueprint assignment ───────────────────────────────────────────────────

function resolveSport(input: OnboardingInput): BlueprintSport {
  if (input.goals.primary === "hyrox" || input.sport.currentSports.some((s) => /hyrox/i.test(s))) {
    return "hyrox";
  }
  if (
    input.goals.primary === "running" ||
    input.sport.currentSports.some((s) => /run|marathon|triathlon/i.test(s))
  ) {
    return "running";
  }
  if (
    input.sport.competitionLevel !== "none" &&
    input.sport.currentSports.length > 0
  ) {
    return "field";
  }
  return "none";
}

function movementQualityFromProfile(
  profile: OnboardingMovementProfile
): MovementQualityAssessment {
  return {
    overallPass: profile.overallPass,
    overallScore: profile.overallScore,
    jointCapacityPass: profile.jointCapacityPass,
  };
}

function blueprintOverridesFromGoals(
  goals: OnboardingGoals,
  sport: BlueprintSport
): Partial<BlueprintDecisionInput> {
  const overrides: Partial<BlueprintDecisionInput> = { sport };

  if (goals.primary === "return_to_sport") {
    overrides.movementQuality = { overallPass: false, jointCapacityPass: false };
  }
  if (goals.primary === "longevity" || goals.primary === "general_health") {
    overrides.hasHybridCapacity = false;
  }
  if (goals.primary === "hyrox") {
    overrides.hasHybridCapacity = true;
    overrides.hasRunBase = true;
  }
  if (goals.primary === "running") {
    overrides.hasRunBase = true;
  }

  return overrides;
}

export function assignBlueprint(
  input: OnboardingInput,
  athlete: Athlete,
  state: AthleteState,
  movementProfile: OnboardingMovementProfile
): BlueprintAssignment {
  const sport = resolveSport(input);
  const goalOverrides = blueprintOverridesFromGoals(input.goals, sport);

  const decisionInput = buildBlueprintDecisionInput(athlete, state, {
    ...goalOverrides,
    movementQuality: movementQualityFromProfile(movementProfile),
  });

  let assignment = selectBlueprint(decisionInput);

  assignment = applyPrimaryGoalBlueprintOverride(
    assignment,
    input.goals.primary,
    athlete.trainingAge,
    movementProfile
  );

  return assignment;
}

function applyPrimaryGoalBlueprintOverride(
  assignment: BlueprintAssignment,
  primary: PrimaryGoal,
  trainingAge: TrainingAge,
  movementProfile: OnboardingMovementProfile
): BlueprintAssignment {
  const goalBlueprint: Partial<Record<PrimaryGoal, typeof assignment.blueprintId>> = {
    hybrid_fitness: "hybrid",
    strength: "strength",
    muscle_growth: "hypertrophy",
    fat_loss: "fat-loss",
    running: "running",
    hyrox: "hyrox",
    longevity: "longevity",
    return_to_sport: "return-to-sport",
    general_health: "athletic-foundation",
    athletic_performance: "performance",
  };

  let target = goalBlueprint[primary] ?? assignment.blueprintId;

  if (
    !movementProfile.overallPass &&
    ["performance", "hyrox", "hybrid"].includes(target)
  ) {
    target = trainingAge === "beginner" ? "athletic-foundation" : "strength";
  }
  if (!movementProfile.jointCapacityPass && target === "performance") {
    target = "athletic-foundation";
  }
  if (primary === "return_to_sport") {
    target = "return-to-sport";
  }

  if (target === assignment.blueprintId) return assignment;

  return {
    ...assignment,
    blueprintId: target,
    candidateBlueprintId: goalBlueprint[primary],
    reasons: [
      ...assignment.reasons,
      `Primary goal (${primary.replace(/_/g, " ")}) routed to ${BLUEPRINT_LABELS[target] ?? target} blueprint.`,
    ],
    confidence: Math.min(assignment.confidence + 0.05, 0.95),
  };
}

// ─── Training debt ──────────────────────────────────────────────────────────

export function calculateInitialTrainingDebt(
  input: OnboardingInput,
  athlete: Athlete,
  state: AthleteState,
  blueprintId: BlueprintAssignment["blueprintId"],
  movementProfile: OnboardingMovementProfile
): TrainingDebtSnapshot {
  const objectives: TrainingObjective[] = WEEKLY_OBJECTIVES.map((o) => ({
    ...o,
  }));

  const base = calculateTrainingDebt({
    athlete,
    state,
    readiness: calculateReadiness(state),
    blueprintId,
    objectives,
    movementRequirements: [],
    history: { completedSessions: [], weekNumber: 1 },
  });

  const entries = [...base.entries];
  let mobilityDebt = base.mobilityDebt;
  let posteriorChainDebt = base.posteriorChainDebt;
  let sprintLocomotionDebt = base.sprintLocomotionDebt;
  let powerDebt = base.powerDebt;
  let conditioningDebt = base.conditioningDebt;
  let unilateralDebt = base.unilateralDebt;

  for (const opp of movementProfile.opportunities) {
    if (opp.includes("mobility") || opp.includes("joint")) {
      mobilityDebt += 25;
      entries.push({
        id: `onboard-mobility-${Date.now()}`,
        dimension: "mobility",
        key: "mobility",
        amount: 25,
        priority: 75,
        reason: "under_served",
        message: opp,
        resolved: false,
        createdWeek: 1,
      });
    }
    if (opp.includes("posterior") || opp.includes("hinge")) {
      posteriorChainDebt += 20;
    }
    if (opp.includes("sprint") || opp.includes("jump")) {
      sprintLocomotionDebt += 20;
      powerDebt += 15;
    }
    if (opp.includes("pulling")) {
      entries.push({
        id: `onboard-pull-${Date.now()}`,
        dimension: "movement_pattern",
        key: "pull",
        amount: 20,
        priority: 70,
        reason: "under_served",
        message: opp,
        resolved: false,
        createdWeek: 1,
      });
    }
    if (opp.includes("squat")) {
      entries.push({
        id: `onboard-squat-${Date.now()}`,
        dimension: "movement_pattern",
        key: "squat",
        amount: 18,
        priority: 68,
        reason: "under_served",
        message: opp,
        resolved: false,
        createdWeek: 1,
      });
    }
  }

  if (experienceScore(input.history.runningExperience) <= 1 && input.goals.primary === "running") {
    conditioningDebt += 30;
    entries.push({
      id: `onboard-run-base-${Date.now()}`,
      dimension: "conditioning",
      key: "running",
      amount: 30,
      priority: 80,
      reason: "under_served",
      message: "Build aerobic base before high-intensity run work",
      resolved: false,
      createdWeek: 1,
    });
  }

  if (input.strength.singleLegStability <= 3) {
    unilateralDebt += 22;
    entries.push({
      id: `onboard-unilateral-${Date.now()}`,
      dimension: "unilateral",
      key: "lunge",
      amount: 22,
      priority: 72,
      reason: "under_served",
      message: "Single-leg stability needs foundation work",
      resolved: false,
      createdWeek: 1,
    });
  }

  applyConditioningDebt(input.conditioning, conditioningDebt, entries);

  const ranked = [...entries].sort((a, b) => b.priority - a.priority);

  return {
    ...base,
    entries,
    ranked,
    mobilityDebt: clamp(mobilityDebt, 0, 100),
    posteriorChainDebt: clamp(posteriorChainDebt, 0, 100),
    sprintLocomotionDebt: clamp(sprintLocomotionDebt, 0, 100),
    powerDebt: clamp(powerDebt, 0, 100),
    conditioningDebt: clamp(conditioningDebt, 0, 100),
    unilateralDebt: clamp(unilateralDebt, 0, 100),
    explanations: [
      ...base.explanations,
      "Initial training debt seeded from onboarding assessment.",
      ...movementProfile.opportunities.map((o) => `Opportunity: ${o}`),
    ],
  };
}

function applyConditioningDebt(
  conditioning: OnboardingConditioningAssessment,
  conditioningDebt: number,
  entries: TrainingDebtSnapshot["entries"]
): void {
  if (conditioning.skipped) return;
  if (conditioning.zone2MinutesComfortable < 20) {
    entries.push({
      id: `onboard-zone2-${Date.now()}`,
      dimension: "conditioning",
      key: "zone2",
      amount: 25,
      priority: 65,
      reason: "under_served",
      message: "Build Zone 2 base before adding intensity",
      resolved: false,
      createdWeek: 1,
    });
  }
  if (conditioning.intervalTolerance <= 2) {
    entries.push({
      id: `onboard-intervals-${Date.now()}`,
      dimension: "conditioning",
      key: "intervals",
      amount: 15,
      priority: 55,
      reason: "under_served",
      message: "Interval tolerance low — progress conditioning gradually",
      resolved: false,
      createdWeek: 1,
    });
  }
}

// ─── Readiness baseline ─────────────────────────────────────────────────────

export function calculateInitialReadiness(
  input: OnboardingInput,
  state: AthleteState
): ReadinessBaseline {
  const report = calculateReadiness(state);
  const factors = [...report.limitingFactors];

  if (input.lifestyle.sleepHours < 6) {
    factors.push("Sleep below coaching threshold");
  }
  if (input.lifestyle.stress >= 8) {
    factors.push("High life stress — volume will start conservative");
  }
  if (input.medical.currentPain.some((p) => p.severity >= 5)) {
    factors.push("Active pain — sessions will adapt around irritable areas");
  }
  if (!input.medical.medicalClearance) {
    factors.push("Medical clearance pending — conservative programming applied");
  }

  let score = report.score;
  if (!input.medical.medicalClearance) score = Math.min(score, 55);

  return {
    score,
    status: score >= 75 ? "green" : score >= 55 ? "amber" : "red",
    limitingFactors: [...new Set(factors)],
  };
}

// ─── Learning profile ───────────────────────────────────────────────────────

export function calculateInitialLearningProfile(
  input: OnboardingInput,
  athleteId: string
): AthleteLearningProfile {
  const profile = createDefaultLearningProfile(athleteId);

  profile.preferredSessionDurationMinutes = input.schedule.preferredSessionMinutes;
  profile.preferredEquipment = [...input.equipment.available];

  profile.behaviour = {
    ...profile.behaviour,
    consistencyScore: input.mindset.consistency * 10,
    preferredTrainingDays: input.schedule.trainingDays,
    averageSessionMinutes: input.schedule.preferredSessionMinutes,
    motivationTrend: input.mindset.motivation - 5,
    sessionsObserved: 0,
  };

  profile.recovery = {
    ...profile.recovery,
    sleepSensitivity: input.lifestyle.sleepHours < 7 ? 0.7 : 0.4,
    stressSensitivity: input.lifestyle.stress >= 7 ? 0.75 : 0.45,
    nutritionSensitivity:
      input.lifestyle.nutritionQuality === "poor"
        ? 0.8
        : input.lifestyle.nutritionQuality === "excellent"
          ? 0.3
          : 0.5,
  };

  profile.preferredConditioningStyle = resolveConditioningStyle(
    input.conditioning
  );

  if (input.mindset.enjoyedTrainingStyles.length > 0) {
    profile.insights.push({
      id: `onboard-enjoy-${Date.now()}`,
      category: "behaviour",
      message: `Enjoys: ${input.mindset.enjoyedTrainingStyles.slice(0, 3).join(", ")}`,
      confidence: 0.6,
      evidenceCount: 1,
      createdAt: new Date().toISOString(),
      priority: 60,
      active: true,
    });
  }

  if (input.mindset.dislikedTrainingStyles.length > 0) {
    profile.insights.push({
      id: `onboard-dislike-${Date.now()}`,
      category: "behaviour",
      message: `Prefers to avoid: ${input.mindset.dislikedTrainingStyles.slice(0, 3).join(", ")}`,
      confidence: 0.6,
      evidenceCount: 1,
      createdAt: new Date().toISOString(),
      priority: 55,
      active: true,
    });
  }

  if (input.mindset.biggestChallenge.trim()) {
    profile.insights.push({
      id: `onboard-challenge-${Date.now()}`,
      category: "behaviour",
      message: `Primary challenge: ${input.mindset.biggestChallenge.trim()}`,
      confidence: 0.75,
      evidenceCount: 1,
      createdAt: new Date().toISOString(),
      priority: 80,
      active: true,
    });
  }

  for (const pain of input.medical.currentPain) {
    if (pain.severity >= 3) {
      profile.painPatterns[pain.area] = pain.severity;
    }
  }

  return profile;
}

function resolveConditioningStyle(
  conditioning: OnboardingConditioningAssessment
): ConditioningStyle {
  if (conditioning.skipped) return "unknown";
  if (conditioning.intervalTolerance >= 4) return "intervals";
  if (conditioning.zone2MinutesComfortable >= 30) return "zone2";
  if (conditioning.runningAbility !== "none") return "mixed";
  return "zone2";
}

// ─── Coach summary ──────────────────────────────────────────────────────────

export function generateCoachSummary(
  input: OnboardingInput,
  athlete: Athlete,
  blueprint: BlueprintAssignment,
  movementProfile: OnboardingMovementProfile
): CoachSummary {
  const blueprintName =
    BLUEPRINT_LABELS[blueprint.blueprintId] ?? blueprint.blueprintId;

  const opportunities =
    movementProfile.opportunities.length > 0
      ? movementProfile.opportunities
      : ["Build balanced movement across all patterns"];

  const strengths =
    movementProfile.strengths.length > 0
      ? movementProfile.strengths
      : ["Commitment to showing up", "Openness to coaching"];

  const phasePlan = buildPhasePlan(input, blueprint.blueprintId, athlete.trainingAge);

  const headline = `Based on your goals, experience and current movement profile, ATHLETE has selected the ${blueprintName} Blueprint.`;

  const opportunityBullets = opportunities.map((o) => `• ${o}`).join("\n");
  const strengthBullets = strengths.map((s) => `• ${s}`).join("\n");

  const fullText = [
    headline,
    "",
    "Your greatest opportunities are:",
    opportunityBullets,
    "",
    "Your strengths are:",
    strengthBullets,
    "",
    phasePlan,
  ].join("\n");

  return {
    headline,
    blueprintExplanation: blueprint.reasons[0] ?? `Routed to ${blueprintName} based on your primary goal.`,
    opportunities,
    strengths,
    firstPhasePlan: phasePlan,
    closingNote:
      "Every session will adapt to how you feel — but the direction stays clear.",
    fullText,
  };
}

function buildPhasePlan(
  input: OnboardingInput,
  blueprintId: string,
  trainingAge: TrainingAge
): string {
  const weeks = trainingAge === "beginner" ? 6 : 4;
  const goal = input.goals.primary;

  if (goal === "return_to_sport" || !input.medical.medicalClearance) {
    return `Your first ${weeks} weeks will prioritise pain-free movement, joint capacity, and tissue tolerance before progressing load or speed.`;
  }
  if (
    goal === "athletic_performance" ||
    goal === "hybrid_fitness" ||
    blueprintId === "hybrid" ||
    blueprintId === "performance"
  ) {
    return `Your first ${weeks} weeks will prioritise movement quality, joint capacity and foundational strength before progressing toward higher power output.`;
  }
  if (goal === "running" || blueprintId === "running") {
    return `Your first ${weeks} weeks will build aerobic base and run-resilient strength before adding speed or race-specific intervals.`;
  }
  if (goal === "fat_loss" || blueprintId === "fat-loss") {
    return `Your first ${weeks} weeks will preserve strength while building sustainable conditioning — no crash volume.`;
  }
  if (goal === "muscle_growth" || blueprintId === "hypertrophy") {
    return `Your first ${weeks} weeks will establish quality reps and structural balance before pushing volume higher.`;
  }
  return `Your first ${weeks} weeks will establish movement standards, joint capacity, and consistent training rhythm.`;
}

// ─── Coaching priorities & assessment schedule ──────────────────────────────

export function deriveCoachingPriorities(
  movementProfile: OnboardingMovementProfile,
  trainingDebt: TrainingDebtSnapshot,
  input: OnboardingInput
): CoachingPriority[] {
  const priorities: CoachingPriority[] = [];

  for (const entry of trainingDebt.ranked.slice(0, 5)) {
    priorities.push({
      id: entry.id,
      priority: entry.priority,
      dimension: entry.dimension,
      message: entry.message,
      rationale: "Identified during onboarding assessment",
    });
  }

  if (input.medical.currentPain.length > 0) {
    priorities.unshift({
      id: "pain-management",
      priority: 95,
      dimension: "recovery",
      message: "Train around pain — never through it",
      rationale: "Active pain reported in medical section",
    });
  }

  if (input.mindset.consistency <= 4) {
    priorities.push({
      id: "consistency",
      priority: 85,
      dimension: "behaviour",
      message: "Protect consistency over intensity",
      rationale: "Self-reported consistency is low",
    });
  }

  for (const opp of movementProfile.opportunities.slice(0, 3)) {
    if (!priorities.some((p) => p.message === opp)) {
      priorities.push({
        id: `opp-${opp.slice(0, 20)}`,
        priority: 60,
        dimension: "movement_pattern",
        message: opp,
        rationale: "Movement assessment opportunity",
      });
    }
  }

  return priorities
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 8);
}

export function buildAssessmentSchedule(
  input: OnboardingInput,
  movementProfile: OnboardingMovementProfile
): AssessmentScheduleItem[] {
  const schedule: AssessmentScheduleItem[] = [
    {
      id: "week-1-baseline",
      week: 1,
      title: "Movement quality check-in",
      description: "Confirm squat, hinge, and push patterns under light load",
      patterns: ["squat", "hinge", "push"],
    },
    {
      id: "week-2-mobility",
      week: 2,
      title: "Mobility & joint capacity",
      description: "Re-test ankle, hip, and thoracic positions",
      patterns: ["mobility", "squat"],
    },
  ];

  if (movementProfile.opportunities.some((o) => o.includes("pull"))) {
    schedule.push({
      id: "week-3-pull",
      week: 3,
      title: "Pull strength reassessment",
      description: "Track pulling progression — scapular control and range",
      patterns: ["pull"],
    });
  }

  if (
    input.goals.primary === "athletic_performance" ||
    input.goals.primary === "hybrid_fitness"
  ) {
    schedule.push({
      id: "week-4-power",
      week: 4,
      title: "Power readiness screen",
      description: "Jump landing and sprint mechanics when fresh",
      patterns: ["jump", "land", "sprint"],
    });
  }

  if (input.goals.primary === "running") {
    schedule.push({
      id: "week-4-run",
      week: 4,
      title: "Running economy check",
      description: "Easy run quality and tissue tolerance",
      patterns: ["sprint", "locomotion"],
    });
  }

  return schedule;
}

// ─── Progress bundle ──────────────────────────────────────────────────────────

export function buildInitialProgress(
  trainingDebt: TrainingDebtSnapshot,
  learningProfile: AthleteLearningProfile,
  athlete?: Athlete
): AthleteProgress {
  const objectives = athlete?.goals?.length
    ? buildWeeklyObjectivesFromGoals(athlete.goals)
    : WEEKLY_OBJECTIVES.map((objective) => ({ ...objective }));

  return {
    objectives,
    trainingDebt: trainingDebt.objectiveDebt,
    sessionHistory: [],
    exercisePerformance: {},
    learning: learningProfile,
  };
}

// ─── Starter program (gold standard first week) ─────────────────────────────

const DEFAULT_PROGRESSION_PATH: StarterProgressionHint[] = [
  { pattern: "squat", currentExerciseId: "goblet-squat", nextExerciseId: "front-squat" },
  { pattern: "hinge", currentExerciseId: "romanian-deadlift", nextExerciseId: "trap-bar-deadlift" },
  { pattern: "push", currentExerciseId: "push-up", nextExerciseId: "bench-press" },
  { pattern: "pull", currentExerciseId: "inverted-row", nextExerciseId: "pull-up" },
];

function prefersBikeOverRun(input: OnboardingInput): boolean {
  const hasBike = input.equipment.available.includes("bike");
  const avoidsRun = input.medical.currentPain.some(
    (p) => (p.area === "knee" || p.area === "ankle") && p.severity >= 3
  );
  return hasBike && avoidsRun;
}

export function generateStarterProgram(input: OnboardingInput): StarterProgram {
  let slots = [...STARTER_WEEK_EXERCISES];
  const primary = input.goals.primary;

  if (primary === "fat_loss" || primary === "running" || primary === "hyrox") {
    slots = slots.map((slot) =>
      slot.phase === "conditioning"
        ? { ...slot, exerciseId: "zone2-run", rationale: "Aerobic base for composition / endurance goal" }
        : slot
    );
  } else if (primary === "muscle_growth" || primary === "strength") {
    slots = slots.map((slot) =>
      slot.phase === "strength" && slot.exerciseId === "push-up"
        ? { ...slot, exerciseId: "bench-press", rationale: "Primary horizontal push for hypertrophy / strength" }
        : slot
    );
  } else if (primary === "longevity" || primary === "return_to_sport") {
    slots = slots.map((slot) =>
      slot.phase === "prep"
        ? { ...slot, exerciseId: "cat-cow", rationale: "Mobility-first entry for longevity / return-to-sport" }
        : slot
    );
  }

  if (input.sport.currentSports.includes("hyrox")) {
    slots = slots.map((slot) =>
      slot.exerciseId === "zone2-run"
        ? { ...slot, exerciseId: "rower-zone2", rationale: "Hyrox-specific aerobic base" }
        : slot
    );
  }

  slots = slots.map((slot) => {
    if (slot.exerciseId === "zone2-run" && prefersBikeOverRun(input)) {
      return {
        ...slot,
        exerciseId: "bike-zone2",
        rationale: "Low-impact aerobic base — bike preferred given equipment/injury profile",
      };
    }
    return { ...slot };
  });

  const sessionDays = new Set(slots.map((s) => s.day));
  const title =
    primary === "fat_loss"
      ? "Foundation Week — Fat Loss Path"
      : primary === "muscle_growth"
        ? "Foundation Week — Hypertrophy Path"
        : primary === "running" || primary === "hyrox"
          ? "Foundation Week — Engine Path"
          : "Foundation Week — Gold Standard Path";

  return {
    week: 1,
    title,
    totalSessions: sessionDays.size,
    slots,
    progressionPath: DEFAULT_PROGRESSION_PATH,
  };
}

// ─── Complete onboarding ────────────────────────────────────────────────────

export function completeOnboarding(
  input: OnboardingInput,
  athleteId?: string
): OnboardingResult {
  const athlete = generateInitialAthleteProfile(input, athleteId);
  const state = buildInitialAthleteState(input);
  const movementProfile = calculateInitialMovementScores(input);
  const blueprint = assignBlueprint(input, athlete, state, movementProfile);
  const trainingDebt = calculateInitialTrainingDebt(
    input,
    athlete,
    state,
    blueprint.blueprintId,
    movementProfile
  );
  const readinessBaseline = calculateInitialReadiness(input, state);
  const learningProfile = calculateInitialLearningProfile(input, athlete.id);
  const progress = buildInitialProgress(trainingDebt, learningProfile, athlete);
  const coachSummary = generateCoachSummary(
    input,
    athlete,
    blueprint,
    movementProfile
  );
  const coachingPriorities = deriveCoachingPriorities(
    movementProfile,
    trainingDebt,
    input
  );
  const assessmentSchedule = buildAssessmentSchedule(input, movementProfile);
  const starterProgram = generateStarterProgram(input);

  return {
    version: ONBOARDING_SCHEMA_VERSION,
    completedAt: input.completedAt ?? new Date().toISOString(),
    athlete,
    progress,
    blueprint,
    movementProfile,
    trainingDebt,
    readinessBaseline,
    learningProfile,
    coachSummary,
    coachingPriorities,
    assessmentSchedule,
    starterProgram,
  };
}

/** @deprecated Use completeOnboarding — maps legacy goals for compatibility */
export function mapPrimaryGoalsToLegacyGoals(goals: OnboardingGoals): Goal[] {
  return mapPrimaryGoalsToAthleteGoals(goals);
}
