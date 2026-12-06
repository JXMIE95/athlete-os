import type { Athlete } from "../types/athlete";
import type { BlueprintSwitchRecommendation } from "../types/blueprint";
import type {
  AdaptationCalculation,
  AdaptationDimension,
  AdaptationOutcome,
  AdaptationSessionInput,
  AthleteAdaptationState,
  BlueprintAdaptationInput,
  FatigueInput,
  MovementFocusRecommendation,
  NextSessionRecommendation,
  ProgressionFlag,
  ProgressionInput,
  RecoveryFocusRecommendation,
  RecoveryInput,
  RegressionFlag,
  RegressionInput,
  SessionExerciseOutcome,
} from "../types/adaptation";
import type { AthleteProgress } from "../types/athleteProgress";
import type { BlueprintId, MovementPattern } from "../types/movement";
import { canonicalPattern } from "../types/movement";
import type { AthleteState } from "../types/state";
import type { CompletedSessionResult } from "../types/sessionResult";
import { getSetCount, isPreparationExercise, hasMovementBreakdown, observedMovementIssues, MOVEMENT_ISSUE_LABELS, setCompletionFraction } from "../lib/sessionSets";
import { summarizeSession, summarizeMissionWork, summarizeDeliveredWork } from "./sessionProgressUpdates";
import { calculateReadiness } from "./readiness";
import {
  updateExercisePerformanceFromSession,
  updateObjectivesAfterSession,
  updateTrainingDebtAfterSession,
} from "./sessionProgressUpdates";

const SLOW_DELTA = 3;
const FATIGUE_DECAY_PER_DAY = 4;
const MAX_SCORE = 100;
const MIN_SCORE = 0;

const BLUEPRINT_UPGRADE_CHAIN: Partial<Record<BlueprintId, BlueprintId>> = {
  "athletic-foundation": "strength",
  strength: "hybrid",
  hypertrophy: "hybrid",
  hybrid: "performance",
  running: "hybrid",
  "fat-loss": "strength",
  longevity: "hybrid",
};

const BLUEPRINT_DOWNGRADE_CHAIN: Partial<Record<BlueprintId, BlueprintId>> = {
  performance: "hybrid",
  hyrox: "hybrid",
  hybrid: "strength",
  hypertrophy: "strength",
  strength: "athletic-foundation",
  running: "athletic-foundation",
  "fat-loss": "strength",
};

const POSTERIOR_PATTERNS: MovementPattern[] = ["hinge", "pull"];
const UNILATERAL_PATTERNS: MovementPattern[] = ["lunge", "step"];
const SPRINT_PATTERNS: MovementPattern[] = ["sprint", "change_direction"];
const JUMP_PATTERNS: MovementPattern[] = ["jump", "land", "throw"];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function defaultAdaptationState(blueprintId: BlueprintId): AthleteAdaptationState {
  const baseScore = 50;
  const dimensions: AthleteAdaptationState["dimensions"] = {
    strength: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    power: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    mobility: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    conditioning: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    movement_quality: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    joint_capacity: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    sprint_exposure: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    jump_exposure: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    posterior_chain: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    unilateral_capacity: { score: baseScore, trend: 0, sessionsSinceExposure: 0 },
    recovery: { score: 65, trend: 0, sessionsSinceExposure: 0 },
    fatigue: { score: 35, trend: 0, sessionsSinceExposure: 0 },
    training_debt: { score: 80, trend: 0, sessionsSinceExposure: 0 },
    blueprint_progress: { score: 10, trend: 0, sessionsSinceExposure: 0 },
  };

  return {
    dimensions,
    movementScores: {},
    fatigue: 35,
    recovery: 65,
    readinessModifier: 0,
    progressionFlags: [],
    regressionFlags: [],
    blueprintId,
    blueprintProgress: 10,
    consecutiveStrongSessions: 0,
    consecutiveWeakSessions: 0,
  };
}

function maxPainSeverity(state: AthleteState): number {
  return Math.max(
    0,
    ...Object.values(state.pain).map((p) => (p.hasPain ? p.severity : 0))
  );
}

function bumpDimension(
  state: AthleteAdaptationState,
  dimension: AdaptationDimension,
  delta: number,
  resetExposure = true
): void {
  const current = state.dimensions[dimension] ?? {
    score: 50,
    trend: 0,
    sessionsSinceExposure: 0,
  };
  const nextScore = clamp(current.score + delta, MIN_SCORE, MAX_SCORE);
  state.dimensions[dimension] = {
    score: nextScore,
    trend: clamp(current.trend + delta * 0.3, -10, 10),
    sessionsSinceExposure: resetExposure ? 0 : current.sessionsSinceExposure + 1,
  };
}

export function analyzeExerciseOutcomes(
  result: CompletedSessionResult
): SessionExerciseOutcome[] {
  const outcomes: SessionExerciseOutcome[] = [];

  for (const sessionExercise of result.session.exercises) {
    if (sessionExercise.rampSet) continue;
    const expected = getSetCount(sessionExercise.prescription);
    const logs = [...new Map((result.setLogs[sessionExercise.id] ?? [])
      .filter(log => Number.isInteger(log.setNumber) && log.setNumber >= 1 && log.setNumber <= expected)
      .map(log => [log.setNumber, log])).values()];
    const completedLogs = logs.filter((l) => l.quality !== "missed");
    const movementIssues = observedMovementIssues(logs);
    const formBreakdown = hasMovementBreakdown(logs);
    const setsCompleted = completedLogs.reduce((sum, log) => sum + setCompletionFraction(log, sessionExercise.prescription), 0);
    const skipped = setsCompleted === 0;
    const completed = setsCompleted > 0 && setsCompleted >= expected * 0.6;

    const rpeValues = completedLogs
      .map((l) => l.actualRPE)
      .filter((v): v is number => v !== undefined && Number.isFinite(v) && v >= 0 && v <= 10);
    const averageRPE =
      rpeValues.length > 0
        ? rpeValues.reduce((a, b) => a + b, 0) / rpeValues.length
        : undefined;

    const targetRPE = sessionExercise.prescription.targetRPE;
    const exceededPrescription =
      setsCompleted === expected && !formBreakdown &&
      averageRPE !== undefined &&
      targetRPE !== undefined &&
      averageRPE <= targetRPE - 1.5;
    const failedPrescription =
      formBreakdown || skipped ||
      setsCompleted < expected * 0.4 ||
      (averageRPE !== undefined && targetRPE !== undefined && averageRPE >= targetRPE + 1.5);

    outcomes.push({
      sessionExerciseId: sessionExercise.id,
      exerciseId: sessionExercise.exercise.id,
      pattern: canonicalPattern(sessionExercise.exercise.movementPattern),
      category: sessionExercise.exercise.category,
      preparation: isPreparationExercise(sessionExercise),
      formBreakdown,
      movementIssues,
      completed,
      skipped,
      setsCompleted,
      setsExpected: expected,
      averageRPE,
      targetRPE,
      exceededPrescription,
      failedPrescription,
    });
  }

  return outcomes;
}

/** Existing session-load calibration, before rest-day decay or score clipping. */
export function calculateSessionFatigueLoad(input: FatigueInput): number {
  const rpeLoad = clamp(Number.isFinite(input.averageRPE) ? input.averageRPE! : 6, 0, 10);
  const durationLoad = clamp(input.sessionDuration / 60, 0, 1.4);
  const completionLoad = 0.85 * clamp(input.completionRate, 0, 1);
  let added = (rpeLoad / 10) * 18 * durationLoad * completionLoad;
  for (const outcome of input.exerciseOutcomes) {
    if (!outcome.skipped && !outcome.preparation && (outcome.category === "power" || outcome.pattern === "sprint")) {
      added += 2 * clamp(outcome.setsCompleted / Math.max(1, outcome.setsExpected), 0, 1);
    }
  }
  if (input.readinessStatus === "amber") added *= 1.1;
  if (input.readinessStatus === "red") added *= 0.75;
  return added;
}

export function calculateFatigue(input: FatigueInput): number {
  // One day remains the legacy standalone default. Real completions supply elapsed time.
  const elapsed = Number.isFinite(input.elapsedDays) ? Math.max(0, input.elapsedDays!) : 1;
  const rested = Math.max(0, input.previousFatigue - FATIGUE_DECAY_PER_DAY * elapsed);
  return Math.round(clamp(rested + calculateSessionFatigueLoad(input), 0, MAX_SCORE) * 10) / 10;
}

export function calculateRecovery(input: RecoveryInput): number {
  // Recovery is an estimate of current condition, not a running sum of
  // repeated check-in penalties. Retain the existing observation weights
  // and neutral starting score, smoothing toward each new observation.
  let observed = 65;
  observed += clamp((input.sleepHours - 6) * 4, -12, 12);
  observed += clamp((input.energy - 5) * 2, -10, 10);
  observed -= clamp((input.soreness - 4) * 2.5, 0, 15);
  observed -= clamp((input.stress - 5) * 2, 0, 12);
  observed -= clamp(input.painSeverity * 1.5, 0, 20);
  observed -= Math.max(0, input.sessionFatigueAdded) * 0.45;
  const target = clamp(observed, 0, MAX_SCORE);
  // Provisional smoothing coefficient; not a physiological measurement.
  const previous = Number.isFinite(input.previousRecovery) ? clamp(input.previousRecovery, 0, MAX_SCORE) : 65;
  return Math.round((previous * 0.7 + target * 0.3) * 10) / 10;
}

export function calculateProgression(input: ProgressionInput): ProgressionFlag[] {
  const flags: ProgressionFlag[] = [];

  const exceeded = input.exerciseOutcomes.filter((o) => !o.preparation && !o.formBreakdown && o.exceededPrescription);
  const strengthExceeded = exceeded.filter(o => o.category === "strength" || o.category === "accessory");
  if (strengthExceeded.length >= 2) {
    flags.push({
      dimension: "strength",
      message: "Exceeded prescription comfortably — progression readiness increased.",
      confidence: 0.75,
    });
  }

  for (const outcome of exceeded) {
    if (outcome.category === "power" || JUMP_PATTERNS.includes(outcome.pattern)) {
      flags.push({
        dimension: "power",
        pattern: outcome.pattern,
        exerciseId: outcome.exerciseId,
        message: `${outcome.pattern} exceeded target RPE — power progression candidate.`,
        confidence: 0.65,
      });
    }
  }

  if (!input.exerciseOutcomes.some(o => !o.preparation && o.formBreakdown) && input.adaptation.consecutiveStrongSessions >= 2 && input.completionRate >= 0.8) {
    flags.push({
      dimension: "blueprint_progress",
      message: "Consistent strong sessions — blueprint progression under review.",
      confidence: 0.6,
    });
  }

  return flags;
}

export function calculateRegression(input: RegressionInput): RegressionFlag[] {
  const flags: RegressionFlag[] = [];
  const failed = input.exerciseOutcomes.filter(o => !o.preparation && !o.skipped && o.failedPrescription);
  for (const outcome of input.exerciseOutcomes.filter(o => !o.preparation && o.formBreakdown)) {
    flags.push({ dimension: "movement_quality", pattern: outcome.pattern, exerciseId: outcome.exerciseId,
      message: outcome.movementIssues?.length ? `Movement quality: ${outcome.movementIssues.map(issue => MOVEMENT_ISSUE_LABELS[issue]).join("; ")} — regress while preserving intent.` : "Form breakdown reported — repeat with control or choose a suitable regression.", severity: "moderate" });
  }

  if (failed.length >= 2) {
    flags.push({
      dimension: "movement_quality",
      message: "Multiple movements failed prescription — regression likelihood increased.",
      severity: failed.length >= 3 ? "high" : "moderate",
    });
  }

  if (input.painSeverity >= 4) {
    flags.push({
      dimension: "joint_capacity",
      message: "Pain increased — reduce joint stress and emphasise recovery.",
      severity: input.painSeverity >= 7 ? "high" : "moderate",
    });
  }

  if (input.consecutiveWeakSessions >= 2) {
    flags.push({
      dimension: "strength",
      message: "Struggling across multiple sessions — load regression recommended.",
      severity: "moderate",
    });
  }

  const skippedMobility = input.exerciseOutcomes.filter(
    (o) => (o.category === "mobility" || o.pattern === "mobility") && o.skipped
  );
  if (skippedMobility.length > 0) {
    flags.push({
      dimension: "mobility",
      message: "Mobility work skipped — mobility debt will increase.",
      severity: "low",
    });
  }

  return flags;
}

export function recommendBlueprintSwitch(
  input: BlueprintAdaptationInput
): BlueprintSwitchRecommendation {
  const { athlete, blueprintId, adaptation, trainingDebt } = input;
  const unresolvedDebt = trainingDebt.filter((d) => !d.resolved).length;
  const triggers: BlueprintSwitchRecommendation["triggers"] = [];
  const reasons: string[] = [];

  if (
    input.consecutiveWeakSessions >= 3 ||
    adaptation.fatigue >= 75 ||
    unresolvedDebt >= 4
  ) {
    const to = BLUEPRINT_DOWNGRADE_CHAIN[blueprintId];
    if (to && to !== blueprintId) {
      triggers.push("fatigue_downgrade");
      const limitingFactors = [
        ...(input.consecutiveWeakSessions >= 3 ? ["multiple weak sessions"] : []),
        ...(adaptation.fatigue >= 75 ? ["elevated fatigue"] : []),
        ...(unresolvedDebt >= 4 ? ["unresolved training debt"] : []),
      ];
      reasons.push(`Temporary blueprint regression recommended: ${limitingFactors.join(", ")}.`);
      return { shouldSwitch: true, from: blueprintId, to, triggers, reasons };
    }
    // If already at the safest blueprint, maintain rather than upgrading
    // despite fatigue, weak sessions or outstanding debt.
    return { shouldSwitch: false, to: blueprintId, triggers: [],
      reasons: ["Maintain current blueprint while recovery or training debt is addressed."] };
  }

  if (
    input.consecutiveStrongSessions >= 3 &&
    adaptation.blueprintProgress >= 70 &&
    athlete.trainingAge !== "beginner"
  ) {
    const to = BLUEPRINT_UPGRADE_CHAIN[blueprintId];
    if (to && to !== blueprintId) {
      triggers.push("strength_prerequisite");
      reasons.push(
        "Consistent performance above targets — blueprint progression available."
      );
      return { shouldSwitch: true, from: blueprintId, to, triggers, reasons };
    }
  }

  return {
    shouldSwitch: false,
    to: blueprintId,
    triggers: [],
    reasons: ["Current blueprint remains appropriate — adaptation is gradual."],
  };
}

export function recommendMovementFocus(
  adaptation: AthleteAdaptationState,
  exerciseOutcomes: SessionExerciseOutcome[]
): MovementFocusRecommendation {
  const patterns: MovementPattern[] = [];
  const reasons: string[] = [];

  const dimensionPatternMap: Array<[AdaptationDimension, MovementPattern[], number]> = [
    ["posterior_chain", POSTERIOR_PATTERNS, 45],
    ["unilateral_capacity", UNILATERAL_PATTERNS, 45],
    ["sprint_exposure", SPRINT_PATTERNS, 42],
    ["jump_exposure", JUMP_PATTERNS, 42],
    ["mobility", ["mobility", "breathe"], 40],
    ["strength", ["squat", "hinge", "push", "pull"], 38],
    ["power", JUMP_PATTERNS, 38],
    ["conditioning", ["locomotion", "carry"], 38],
  ];

  for (const [dimension, pats, threshold] of dimensionPatternMap) {
    const score = adaptation.dimensions[dimension]?.score ?? 50;
    if (score < threshold) {
      patterns.push(...pats);
      reasons.push(`${dimension.replace(/_/g, " ")} under-served (score ${score}).`);
    }
  }

  const failedPatterns = exerciseOutcomes
    .filter((o) => o.failedPrescription)
    .map((o) => o.pattern);
  for (const pattern of failedPatterns) {
    if (!patterns.includes(pattern)) patterns.push(pattern);
    reasons.push(`Revisit ${pattern} with quality-first loading.`);
  }

  return {
    patterns: [...new Set(patterns)].slice(0, 6),
    reasons,
  };
}

export function recommendRecoveryFocus(
  adaptation: AthleteAdaptationState,
  state: AthleteState
): RecoveryFocusRecommendation {
  const focuses: string[] = [];
  const reasons: string[] = [];
  const pain = maxPainSeverity(state);

  if (adaptation.recovery < 45 || adaptation.fatigue >= 65) {
    focuses.push("sleep", "mobility_flush", "zone2");
    reasons.push("Recovery score low or fatigue elevated — emphasise restoration.");
  }

  if (pain >= 4) {
    focuses.push("pain_free_rom", "activation", "breathing");
    reasons.push("Pain reported — recovery and joint-friendly work prioritised.");
  }

  if ((adaptation.dimensions.mobility?.score ?? 50) < 40) {
    focuses.push("mobility", "tissue_prep");
    reasons.push("Mobility adaptation lagging — prep volume should increase.");
  }

  if (focuses.length === 0) {
    focuses.push("maintain");
    reasons.push("Recovery on track — maintain current restoration habits.");
  }

  return { focuses: [...new Set(focuses)], reasons };
}

function applyDimensionExposure(
  state: AthleteAdaptationState,
  outcomes: SessionExerciseOutcome[],
  completionRate: number
): void {
  const served = new Set<AdaptationDimension>();

  for (const outcome of outcomes) {
    if (outcome.skipped) continue;
    if (outcome.formBreakdown) {
      state.movementScores[outcome.pattern] = clamp((state.movementScores[outcome.pattern] ?? 50) - 3, MIN_SCORE, MAX_SCORE);
      bumpDimension(state, "movement_quality", -1, false);
      continue;
    }

    if (!outcome.preparation && ["strength", "accessory"].includes(outcome.category)) {
      bumpDimension(state, "strength", SLOW_DELTA, true);
      served.add("strength");
    }
    if (!outcome.preparation && (outcome.category === "power" || JUMP_PATTERNS.includes(outcome.pattern))) {
      bumpDimension(state, "power", SLOW_DELTA, true);
      served.add("power");
    }
    if (!outcome.preparation && JUMP_PATTERNS.includes(outcome.pattern)) {
      bumpDimension(state, "jump_exposure", SLOW_DELTA, true);
      served.add("jump_exposure");
    }
    if (outcome.category === "mobility" || outcome.pattern === "mobility") {
      bumpDimension(state, "mobility", SLOW_DELTA, true);
      served.add("mobility");
    }
    if (!outcome.preparation && (outcome.category === "conditioning" || outcome.pattern === "locomotion")) {
      bumpDimension(state, "conditioning", SLOW_DELTA, true);
      served.add("conditioning");
    }
    if (!outcome.preparation && SPRINT_PATTERNS.includes(outcome.pattern)) {
      bumpDimension(state, "sprint_exposure", SLOW_DELTA, true);
      served.add("sprint_exposure");
    }
    if (!outcome.preparation && POSTERIOR_PATTERNS.includes(outcome.pattern)) {
      bumpDimension(state, "posterior_chain", SLOW_DELTA, true);
      served.add("posterior_chain");
    }
    if (!outcome.preparation && UNILATERAL_PATTERNS.includes(outcome.pattern)) {
      bumpDimension(state, "unilateral_capacity", SLOW_DELTA, true);
      served.add("unilateral_capacity");
    }

    if (outcome.completed && !outcome.failedPrescription) {
      const pattern = outcome.pattern;
      state.movementScores[pattern] = clamp(
        (state.movementScores[pattern] ?? 50) + 2,
        MIN_SCORE,
        MAX_SCORE
      );
      bumpDimension(state, "movement_quality", 1, true);
    }

    if (outcome.failedPrescription) {
      state.movementScores[outcome.pattern] = clamp(
        (state.movementScores[outcome.pattern] ?? 50) - 3,
        MIN_SCORE,
        MAX_SCORE
      );
    }
  }

  if (completionRate >= 0.75 && outcomes.some(o => !o.preparation && o.completed && !o.failedPrescription) && !outcomes.some(o => o.formBreakdown)) {
    bumpDimension(state, "joint_capacity", 1, true);
  }

  const allDimensions: AdaptationDimension[] = [
    "strength",
    "power",
    "mobility",
    "conditioning",
    "sprint_exposure",
    "jump_exposure",
    "posterior_chain",
    "unilateral_capacity",
  ];

  for (const dimension of allDimensions) {
    if (!served.has(dimension)) {
      const current = state.dimensions[dimension];
      if (current) {
        state.dimensions[dimension] = {
          ...current,
          sessionsSinceExposure: current.sessionsSinceExposure + 1,
          score: clamp(current.score - 1, MIN_SCORE, MAX_SCORE),
        };
      }
    }
  }
}

export function calculateAdaptation(
  input: AdaptationSessionInput,
  exerciseOutcomes: SessionExerciseOutcome[]
): AdaptationCalculation {
  const previous =
    input.progress.adaptation ?? defaultAdaptationState(input.blueprintId);
  const updated: AthleteAdaptationState = {
    ...previous,
    dimensions: { ...previous.dimensions },
    movementScores: { ...previous.movementScores },
    progressionFlags: [],
    regressionFlags: [],
    blueprintId: input.blueprintId,
  };

  const { summary } = input.result;
  const workSummary = summarizeMissionWork(input.result.session, input.result.setLogs);
  const readinessStatus = input.readinessAtSession?.status ?? input.result.readinessStatus ?? calculateReadiness(input.state).status;
  const postState = input.postSessionState ?? input.state;
  const pain = maxPainSeverity(postState);

  applyDimensionExposure(updated, exerciseOutcomes, summary.completionRate);

  // Apply decay exactly once, based on elapsed time rather than session count.
  // Use the last adaptation timestamp where available, otherwise valid history.
  const completedAt = Date.parse(input.result.completedAt);
  const adaptedAt = Date.parse(previous.lastAdaptedAt ?? "");
  const historyDates = input.progress.sessionHistory.map(entry => Date.parse(entry.completedAt))
    .filter(at => Number.isFinite(at) && at <= completedAt);
  const lastCompleted = Number.isFinite(adaptedAt) && adaptedAt <= completedAt
    ? adaptedAt : historyDates.length ? Math.max(...historyDates) : NaN;
  const elapsedDays = Number.isFinite(lastCompleted) && Number.isFinite(completedAt)
    ? Math.max(0, (completedAt - lastCompleted) / 86_400_000) : 1;
  const delivered = summarizeDeliveredWork(input.result.session, input.result.setLogs);
  const fatigueInput: FatigueInput = {
    sessionDuration: delivered.estimatedCompletedMinutes,
    averageRPE: delivered.timeWeightedRPE,
    // Delivered minutes already account for missed work; do not discount twice.
    completionRate: delivered.estimatedCompletedMinutes > 0 ? 1 : 0,
    exerciseOutcomes,
    previousFatigue: previous.fatigue,
    readinessStatus,
    elapsedDays,
  };
  const sessionFatigueAdded = calculateSessionFatigueLoad(fatigueInput);
  updated.fatigue = calculateFatigue(fatigueInput);
  const fatigueAdded = updated.fatigue - previous.fatigue;

  updated.recovery = calculateRecovery({
    sleepHours: postState.sleepHours,
    soreness: postState.soreness,
    stress: postState.stress,
    energy: postState.energy,
    previousRecovery: previous.recovery,
    sessionFatigueAdded,
    painSeverity: pain,
  });

  bumpDimension(updated, "fatigue", 0, false);
  updated.dimensions.fatigue = {
    score: MAX_SCORE - updated.fatigue,
    trend: fatigueAdded > 0 ? -2 : 1,
    sessionsSinceExposure: 0,
  };
  updated.dimensions.recovery = {
    score: updated.recovery,
    trend: updated.recovery > previous.recovery ? 2 : -1,
    sessionsSinceExposure: 0,
  };

  const allowProgression = !input.result.session.isDeloadSession && !input.result.session.isRecoverySession && readinessStatus === "green" && pain < 4 && !exerciseOutcomes.some(o => !o.preparation && o.formBreakdown);
  const progressionFlags = allowProgression ? calculateProgression({
    exerciseOutcomes,
    adaptation: updated,
    completionRate: workSummary.completionRate,
    averageRPE: workSummary.averageRPE,
  }) : [];
  const regressionFlags = calculateRegression({
    exerciseOutcomes,
    adaptation: updated,
    completionRate: summary.completionRate,
    painSeverity: pain,
    consecutiveWeakSessions: previous.consecutiveWeakSessions,
  });

  updated.progressionFlags = progressionFlags;
  updated.regressionFlags = regressionFlags;

  if (allowProgression && workSummary.completionRate >= 0.75 && (workSummary.averageRPE ?? 10) <= 7.5) {
    updated.consecutiveStrongSessions = previous.consecutiveStrongSessions + 1;
    updated.consecutiveWeakSessions = 0;
    updated.blueprintProgress = clamp(
      previous.blueprintProgress + SLOW_DELTA,
      0,
      MAX_SCORE
    );
  } else if (!input.result.session.isDeloadSession && !input.result.session.isRecoverySession && workSummary.completionRate < 0.5) {
    updated.consecutiveWeakSessions = previous.consecutiveWeakSessions + 1;
    updated.consecutiveStrongSessions = 0;
    updated.blueprintProgress = clamp(previous.blueprintProgress - 2, 0, MAX_SCORE);
  } else {
    updated.consecutiveStrongSessions = 0;
    updated.consecutiveWeakSessions = Math.max(0, previous.consecutiveWeakSessions - 1);
  }

  updated.dimensions.blueprint_progress = {
    score: updated.blueprintProgress,
    trend: updated.blueprintProgress > previous.blueprintProgress ? 2 : -1,
    sessionsSinceExposure: 0,
  };

  let readinessModifier = 0;
  if (updated.fatigue >= 70) readinessModifier -= 8;
  if (updated.recovery >= 70) readinessModifier += 3;
  if (pain >= 5) readinessModifier -= 6;
  if (summary.averageRPE !== undefined && summary.averageRPE >= 8.5) readinessModifier -= 4;
  if (summary.averageRPE !== undefined && summary.averageRPE <= 6) readinessModifier += 2;
  updated.readinessModifier = clamp(readinessModifier, -15, 5);

  if (pain >= 4) {
    bumpDimension(updated, "joint_capacity", -4, false);
  }

  const skippedMobility = exerciseOutcomes.some(
    (o) => (o.category === "mobility" || o.pattern === "mobility") && o.skipped
  );
  if (skippedMobility) {
    bumpDimension(updated, "mobility", -5, false);
    bumpDimension(updated, "training_debt", -8, false);
  } else if (workSummary.completionRate >= 0.7 && !exerciseOutcomes.some(o => !o.preparation && o.formBreakdown)) {
    bumpDimension(updated, "training_debt", 4, true);
  }

  updated.lastAdaptedAt = input.result.completedAt;

  return {
    previous,
    updated,
    exerciseOutcomes,
    events: [],
    deltaFatigue: fatigueAdded,
    deltaRecovery: updated.recovery - previous.recovery,
  };
}

function buildNextSessionRecommendations(
  calculation: AdaptationCalculation,
  blueprintRec: BlueprintSwitchRecommendation,
  movementFocus: MovementFocusRecommendation,
  recoveryFocus: RecoveryFocusRecommendation
): NextSessionRecommendation[] {
  const recs: NextSessionRecommendation[] = [];
  const { updated } = calculation;

  for (const flag of updated.progressionFlags) {
    recs.push({
      kind: flag.dimension === "power" ? "add_power" : "progress_load",
      message: flag.message,
      priority: Math.round(flag.confidence * 100),
    });
  }

  for (const flag of updated.regressionFlags) {
    const kind =
      flag.dimension === "mobility"
        ? "add_mobility"
        : flag.dimension === "joint_capacity"
          ? "add_recovery"
          : "reduce_load";
    recs.push({
      kind,
      message: flag.message,
      priority: flag.severity === "high" ? 85 : flag.severity === "moderate" ? 65 : 45,
    });
  }

  if (blueprintRec.shouldSwitch && blueprintRec.triggers.includes("strength_prerequisite")) {
    recs.push({
      kind: "blueprint_progression",
      message: blueprintRec.reasons[0] ?? "Blueprint progression recommended.",
      priority: 70,
    });
  } else if (blueprintRec.shouldSwitch) {
    recs.push({
      kind: "blueprint_regression",
      message: blueprintRec.reasons[0] ?? "Blueprint regression recommended.",
      priority: 80,
    });
  }

  if (updated.fatigue >= 65) {
    recs.push({
      kind: "reduce_intensity",
      message: "Fatigue elevated — next session should bias submaximal work.",
      priority: 75,
    });
  }

  for (const reason of movementFocus.reasons.slice(0, 2)) {
    recs.push({
      kind: "movement_focus",
      message: reason,
      priority: 55,
    });
  }

  for (const reason of recoveryFocus.reasons.slice(0, 1)) {
    recs.push({
      kind: "add_recovery",
      message: reason,
      priority: 60,
    });
  }

  if (recs.length === 0) {
    recs.push({
      kind: "maintain",
      message: "Maintain current trajectory — no major adaptation shift required.",
      priority: 30,
    });
  }

  return recs.sort((a, b) => b.priority - a.priority);
}

export function processCompletedSession(
  input: AdaptationSessionInput
): AdaptationOutcome {
  const { result, progress, athlete, state, blueprintId } = input;
  const summary = summarizeSession(result.session, result.setLogs);
  const workSummary = summarizeMissionWork(result.session, result.setLogs);
  const resultWithSummary = { ...result, summary, missionSummary: workSummary };

  const objectivesUpdate = updateObjectivesAfterSession(
    progress.objectives,
    result.objectiveId,
    workSummary
  );

  const trainingDebt = updateTrainingDebtAfterSession(
    progress.trainingDebt,
    progress.objectives,
    result.objectiveId,
    workSummary
  );

  const exercisePerformance = updateExercisePerformanceFromSession(
    progress.exercisePerformance,
    result.session,
    result.setLogs,
    result.completedAt
  );

  const exerciseOutcomes = analyzeExerciseOutcomes(resultWithSummary);
  const calculation = calculateAdaptation(
    { ...input, result: resultWithSummary },
    exerciseOutcomes
  );

  const blueprintRecommendation = recommendBlueprintSwitch({
    athlete,
    blueprintId,
    adaptation: calculation.updated,
    consecutiveStrongSessions: calculation.updated.consecutiveStrongSessions,
    consecutiveWeakSessions: calculation.updated.consecutiveWeakSessions,
    trainingDebt,
  });

  const movementFocus = recommendMovementFocus(
    calculation.updated,
    exerciseOutcomes
  );
  const recoveryFocus = recommendRecoveryFocus(calculation.updated, state);

  const coachNotes: string[] = [
    objectivesUpdate.statusMessage,
    `Fatigue ${calculation.previous.fatigue} → ${calculation.updated.fatigue}.`,
    `Recovery ${calculation.previous.recovery} → ${calculation.updated.recovery}.`,
  ];

  if (calculation.updated.progressionFlags.length > 0) {
    coachNotes.push(calculation.updated.progressionFlags[0].message);
  }
  if (calculation.updated.regressionFlags.length > 0) {
    coachNotes.push(calculation.updated.regressionFlags[0].message);
  }
  if (blueprintRecommendation.shouldSwitch) {
    coachNotes.push(blueprintRecommendation.reasons[0]);
  }

  const nextSessionRecommendations = buildNextSessionRecommendations(
    calculation,
    blueprintRecommendation,
    movementFocus,
    recoveryFocus
  );

  const messages = [...coachNotes];

  if (result.objectiveId !== "recovery-movement" && progress.objectives.some(o => o.id === result.objectiveId)) {
    if (workSummary.completionRate >= 0.7 && workSummary.missedSets / Math.max(workSummary.totalSets, 1) < 0.35) {
      if (progress.trainingDebt.some(d => !d.resolved && d.objectiveId === result.objectiveId)) {
        messages.push("Training debt for this objective was cleared.");
      }
    } else if (workSummary.completionRate >= 0.4) {
      messages.push("Reduced volume added to training debt — we'll prioritise this soon.");
    } else {
      messages.push("Incomplete work added to training debt.");
    }
  }

  if (summary.averageRPE !== undefined && summary.averageRPE >= 8.5) {
    messages.push(
      `Average RPE was ${summary.averageRPE} — we'll manage load carefully next session.`
    );
  } else if (summary.averageRPE !== undefined && summary.averageRPE <= 6 &&
    !result.session.isDeloadSession && !result.session.isRecoverySession &&
    resultWithSummary.readinessStatus === "green" && maxPainSeverity(input.postSessionState ?? state) < 4 &&
    workSummary.completionRate === 1 && !exerciseOutcomes.some(o => !o.preparation && o.failedPrescription)) {
    messages.push(
      `Average RPE was ${summary.averageRPE} — load may increase where appropriate.`
    );
  }

  const updatedProgress: AthleteProgress = {
    ...progress,
    objectives: objectivesUpdate.objectives,
    trainingDebt,
    sessionHistory: [resultWithSummary, ...progress.sessionHistory].slice(0, 50),
    exercisePerformance,
    adaptation: calculation.updated,
    learning: progress.learning,
    onboarding: progress.onboarding,
  };

  return {
    progress: updatedProgress,
    adaptation: calculation.updated,
    calculation,
    coachNotes,
    nextSessionRecommendations,
    blueprintRecommendation,
    movementFocus: movementFocus.patterns,
    recoveryFocus: recoveryFocus.focuses,
    messages,
  };
}
