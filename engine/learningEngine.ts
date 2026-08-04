import type { Athlete } from "../types/athlete";
import type { Equipment, ExerciseCategory } from "../types/exercise";
import type { BlueprintId, MovementPattern } from "../types/movement";
import { canonicalPattern } from "../types/movement";
import type { AthleteState } from "../types/state";
import type { CompletedSessionResult } from "../types/sessionResult";
import type { SessionExerciseOutcome } from "../types/adaptation";
import type {
  AdaptationProfile,
  AthleteLearningProfile,
  BehaviourPattern,
  BlueprintBiasInput,
  CoachInsight,
  ExerciseBiasInput,
  ExercisePreference,
  LearningEvent,
  LearningOutcome,
  LearningRecommendation,
  LearningSessionInput,
  MovementBiasInput,
  MovementPreference,
  RecoveryBiasInput,
  RecoveryProfile,
  ResponderType,
  StimulusType,
} from "../types/learning";
import { getSetCount } from "../lib/sessionSets";

const MIN_EVIDENCE = 3;
const STRONG_EVIDENCE = 5;
const LOOKBACK_EVENTS = 100;
const SLOW_DELTA = 4;
const DECAY_FACTOR = 0.98;
const MAX_SCORE = 100;
const MIN_SCORE = -100;

const LOWER_PATTERNS: MovementPattern[] = ["squat", "hinge", "lunge", "step"];
const UPPER_PATTERNS: MovementPattern[] = ["push", "pull", "throw"];
const SPRINT_PATTERNS: MovementPattern[] = ["sprint", "locomotion", "change_direction"];
const POWER_PATTERNS: MovementPattern[] = ["jump", "land", "throw", "sprint"];
const UNILATERAL_PATTERNS: MovementPattern[] = ["lunge", "step"];
const POSTERIOR_PATTERNS: MovementPattern[] = ["hinge", "pull"];

const SHOULDER_SENSITIVE_IDS = new Set([
  "overhead-press",
  "barbell-overhead-press",
  "push-press",
  "handstand-push-up",
]);

const LANDMINE_PREFERRED_IDS = new Set([
  "landmine-press",
  "landmine-row",
  "half-kneeling-landmine-press",
]);

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function maxPainSeverity(state: AthleteState): number {
  return Math.max(
    0,
    ...Object.values(state.pain).map((p) => (p.hasPain ? p.severity : 0))
  );
}

function hasShoulderPain(state: AthleteState): boolean {
  const shoulder = state.pain.shoulder;
  const upperBack = state.pain.upperBack;
  return (
    (shoulder.hasPain && shoulder.severity >= 4) ||
    (upperBack.hasPain && upperBack.severity >= 4)
  );
}

function dayOfWeek(iso: string): number {
  return new Date(iso).getDay();
}

function defaultRecoveryProfile(): RecoveryProfile {
  return {
    typicalRecoveryHours: 48,
    recoveryAfterUpperBody: 36,
    recoveryAfterLowerBody: 60,
    recoveryAfterSprint: 72,
    recoveryAfterPower: 48,
    sleepSensitivity: 0.5,
    stressSensitivity: 0.5,
    nutritionSensitivity: 0.5,
    readinessReliability: 0.5,
    fatigueAccumulationRate: 0.5,
    observations: 0,
  };
}

function defaultAdaptationProfile(): AdaptationProfile {
  return {
    responderType: "unknown",
    stimulusResponse: {},
    observations: 0,
  };
}

function defaultBehaviour(): BehaviourPattern {
  return {
    consistencyScore: 50,
    missedSessionCount: 0,
    preferredTrainingDays: [],
    sessionCompletionRate: 0.7,
    exerciseCompliance: 0.7,
    mobilityCompliance: 0.7,
    conditioningCompliance: 0.7,
    averageSessionMinutes: 50,
    motivationTrend: 0,
    sessionsObserved: 0,
  };
}

export function createDefaultLearningProfile(athleteId: string): AthleteLearningProfile {
  return {
    athleteId,
    exercisePreferences: {},
    movementPreferences: {},
    recovery: defaultRecoveryProfile(),
    adaptation: defaultAdaptationProfile(),
    behaviour: defaultBehaviour(),
    favouriteExercises: [],
    avoidedExercises: [],
    preferredEquipment: [],
    preferredMovementPatterns: [],
    preferredSessionDurationMinutes: 50,
    preferredConditioningStyle: "unknown",
    painPatterns: {},
    compensations: [],
    asymmetries: [],
    insights: [],
    events: [],
    sessionsProcessed: 0,
  };
}

function decayProfile(profile: AthleteLearningProfile): void {
  for (const pref of Object.values(profile.exercisePreferences)) {
    pref.preferenceScore = clamp(pref.preferenceScore * DECAY_FACTOR, MIN_SCORE, MAX_SCORE);
  }
  for (const pref of Object.values(profile.movementPreferences)) {
    if (!pref) continue;
    pref.preferenceScore = clamp(pref.preferenceScore * DECAY_FACTOR, MIN_SCORE, MAX_SCORE);
  }
  for (const insight of profile.insights) {
    insight.priority = Math.round(insight.priority * DECAY_FACTOR);
    if (insight.priority < 20) insight.active = false;
  }
}

function analyzeOutcomes(result: CompletedSessionResult): SessionExerciseOutcome[] {
  const outcomes: SessionExerciseOutcome[] = [];

  for (const sessionExercise of result.session.exercises) {
    const expected = getSetCount(sessionExercise.prescription);
    const logs = result.setLogs[sessionExercise.id] ?? [];
    const completedLogs = logs.filter((l) => l.quality !== "missed");
    const setsCompleted = completedLogs.length;
    const skipped = setsCompleted === 0;
    const completed = setsCompleted > 0 && setsCompleted >= expected * 0.6;

    const rpeValues = completedLogs
      .map((l) => l.actualRPE)
      .filter((v): v is number => v !== undefined);
    const averageRPE =
      rpeValues.length > 0
        ? rpeValues.reduce((a, b) => a + b, 0) / rpeValues.length
        : undefined;

    const targetRPE = sessionExercise.prescription.targetRPE;
    const exceededPrescription =
      completed &&
      averageRPE !== undefined &&
      targetRPE !== undefined &&
      averageRPE <= targetRPE - 1.5;
    const failedPrescription =
      skipped ||
      setsCompleted < expected * 0.4 ||
      (averageRPE !== undefined &&
        targetRPE !== undefined &&
        averageRPE >= targetRPE + 1.5);

    outcomes.push({
      sessionExerciseId: sessionExercise.id,
      exerciseId: sessionExercise.exercise.id,
      pattern: canonicalPattern(sessionExercise.exercise.movementPattern),
      category: sessionExercise.exercise.category,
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

function inferStimuli(
  outcome: SessionExerciseOutcome,
  sessionDuration: number,
  totalSets: number
): StimulusType[] {
  const stimuli: StimulusType[] = [];
  const { category, pattern } = outcome;

  if (category === "strength" || category === "accessory") stimuli.push("strength");
  if (category === "power" || POWER_PATTERNS.includes(pattern)) {
    stimuli.push("power");
    if (["jump", "land"].includes(pattern)) stimuli.push("plyometrics");
  }
  if (category === "mobility" || pattern === "mobility") stimuli.push("mobility");
  if (category === "conditioning" || pattern === "locomotion") stimuli.push("conditioning");
  if (SPRINT_PATTERNS.includes(pattern)) stimuli.push("sprint");
  if (UNILATERAL_PATTERNS.includes(pattern)) stimuli.push("unilateral");
  if (POSTERIOR_PATTERNS.includes(pattern)) stimuli.push("posterior_chain");
  if (totalSets >= 20) stimuli.push("high_volume");
  if (outcome.averageRPE !== undefined && outcome.averageRPE >= 8) {
    stimuli.push("high_intensity");
  }
  if (sessionDuration >= 55) stimuli.push("density");
  if (category === "warmup") stimuli.push("recovery");

  return [...new Set(stimuli)];
}

function sessionBodyFocus(outcomes: SessionExerciseOutcome[]): "upper" | "lower" | "sprint" | "power" | "mixed" {
  let lower = 0;
  let upper = 0;
  let sprint = 0;
  let power = 0;

  for (const o of outcomes) {
    if (LOWER_PATTERNS.includes(o.pattern)) lower += 1;
    if (UPPER_PATTERNS.includes(o.pattern)) upper += 1;
    if (SPRINT_PATTERNS.includes(o.pattern)) sprint += 1;
    if (POWER_PATTERNS.includes(o.pattern)) power += 1;
  }

  const max = Math.max(lower, upper, sprint, power);
  if (max === 0) return "mixed";
  if (sprint >= 2 && sprint >= max) return "sprint";
  if (power >= 2 && power >= max) return "power";
  if (lower > upper) return "lower";
  if (upper > lower) return "upper";
  return "mixed";
}

function weightedMovingAverage(
  current: number,
  observation: number,
  count: number,
  weight = 0.15
): number {
  if (count <= 0) return observation;
  const effectiveWeight = weight * Math.min(1, count / MIN_EVIDENCE);
  return current * (1 - effectiveWeight) + observation * effectiveWeight;
}

function pushEvent(
  profile: AthleteLearningProfile,
  event: Omit<LearningEvent, "id">
): LearningEvent {
  const entry: LearningEvent = {
    ...event,
    id: `learn-${event.type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  };
  profile.events = [entry, ...profile.events].slice(0, LOOKBACK_EVENTS);
  return entry;
}

export function updateExercisePreferences(
  profile: AthleteLearningProfile,
  result: CompletedSessionResult,
  outcomes: SessionExerciseOutcome[],
  state: AthleteState
): LearningEvent[] {
  const events: LearningEvent[] = [];
  const painBlocksPreference = maxPainSeverity(state) >= 6;

  for (let i = 0; i < result.session.exercises.length; i += 1) {
    const sessionExercise = result.session.exercises[i];
    const outcome = outcomes[i];
    if (!outcome) continue;

    const { exercise } = sessionExercise;
    const existing =
      profile.exercisePreferences[exercise.id] ??
      ({
        exerciseId: exercise.id,
        exerciseName: exercise.name,
        preferenceScore: 0,
        completionCount: 0,
        skipCount: 0,
        failureCount: 0,
        successCount: 0,
        substitutionCount: 0,
        evidenceCount: 0,
      } satisfies ExercisePreference);

    existing.evidenceCount += 1;
    existing.lastObservedAt = result.completedAt;

    if (outcome.skipped) {
      existing.skipCount += 1;
      if (!painBlocksPreference) {
        existing.preferenceScore = clamp(existing.preferenceScore - SLOW_DELTA, MIN_SCORE, MAX_SCORE);
      }
      events.push(
        pushEvent(profile, {
          type: "exercise_skip",
          sessionId: result.id,
          occurredAt: result.completedAt,
          exerciseId: exercise.id,
          message: `${exercise.name} skipped.`,
          weight: 0.6,
        })
      );
    } else if (outcome.failedPrescription) {
      existing.failureCount += 1;
      existing.completionCount += 1;
      if (!painBlocksPreference) {
        existing.preferenceScore = clamp(existing.preferenceScore - SLOW_DELTA * 0.8, MIN_SCORE, MAX_SCORE);
      }
      events.push(
        pushEvent(profile, {
          type: "exercise_failure",
          sessionId: result.id,
          occurredAt: result.completedAt,
          exerciseId: exercise.id,
          message: `${exercise.name} underperformed prescription.`,
          weight: 0.7,
        })
      );
    } else {
      existing.completionCount += 1;
      existing.successCount += 1;
      if (outcome.exceededPrescription) {
        existing.preferenceScore = clamp(existing.preferenceScore + SLOW_DELTA, MIN_SCORE, MAX_SCORE);
      } else {
        existing.preferenceScore = clamp(existing.preferenceScore + SLOW_DELTA * 0.5, MIN_SCORE, MAX_SCORE);
      }
      events.push(
        pushEvent(profile, {
          type: "exercise_success",
          sessionId: result.id,
          occurredAt: result.completedAt,
          exerciseId: exercise.id,
          message: `${exercise.name} completed successfully.`,
          weight: 0.5,
        })
      );
    }

    if (outcome.averageRPE !== undefined) {
      existing.averageRPE = weightedMovingAverage(
        existing.averageRPE ?? outcome.averageRPE,
        outcome.averageRPE,
        existing.evidenceCount
      );
    }

    profile.exercisePreferences[exercise.id] = existing;

    for (const equip of exercise.equipment) {
      if (!profile.preferredEquipment.includes(equip) && existing.successCount >= 2) {
        const equipSuccesses = Object.values(profile.exercisePreferences).filter(
          (p) => p.successCount >= 2
        ).length;
        if (equipSuccesses >= MIN_EVIDENCE) {
          profile.preferredEquipment = [
            ...new Set([...profile.preferredEquipment, equip]),
          ].slice(0, 6);
        }
      }
    }
  }

  profile.favouriteExercises = Object.values(profile.exercisePreferences)
    .filter((p) => p.evidenceCount >= MIN_EVIDENCE && p.preferenceScore >= 15)
    .sort((a, b) => b.preferenceScore - a.preferenceScore)
    .slice(0, 8)
    .map((p) => p.exerciseId);

  profile.avoidedExercises = Object.values(profile.exercisePreferences)
    .filter((p) => p.evidenceCount >= MIN_EVIDENCE && p.preferenceScore <= -15)
    .sort((a, b) => a.preferenceScore - b.preferenceScore)
    .slice(0, 8)
    .map((p) => p.exerciseId);

  if (hasShoulderPain(state)) {
    for (const exerciseId of SHOULDER_SENSITIVE_IDS) {
      const pref = profile.exercisePreferences[exerciseId];
      if (pref && pref.evidenceCount >= 2) {
        pref.preferenceScore = clamp(pref.preferenceScore - SLOW_DELTA * 2, MIN_SCORE, MAX_SCORE);
        if (!profile.avoidedExercises.includes(exerciseId)) {
          profile.avoidedExercises.push(exerciseId);
        }
      }
    }
    for (const exerciseId of LANDMINE_PREFERRED_IDS) {
      const pref = profile.exercisePreferences[exerciseId];
      if (pref) {
        pref.preferenceScore = clamp(pref.preferenceScore + SLOW_DELTA, MIN_SCORE, MAX_SCORE);
      }
    }
  }

  return events;
}

export function updateExerciseSubstitutions(
  profile: AthleteLearningProfile,
  result: CompletedSessionResult
): LearningEvent[] {
  const events: LearningEvent[] = [];
  const swaps = result.session.exerciseSwaps ?? [];
  if (swaps.length === 0) return events;

  for (const swap of swaps) {
    const fromPref =
      profile.exercisePreferences[swap.fromExerciseId] ??
      ({
        exerciseId: swap.fromExerciseId,
        exerciseName: swap.fromExerciseName,
        preferenceScore: 0,
        completionCount: 0,
        skipCount: 0,
        failureCount: 0,
        successCount: 0,
        substitutionCount: 0,
        evidenceCount: 0,
      } satisfies ExercisePreference);

    fromPref.substitutionCount += 1;
    fromPref.evidenceCount += 1;
    fromPref.lastObservedAt = result.completedAt;
    if (swap.kind === "dislike") {
      fromPref.preferenceScore = clamp(
        fromPref.preferenceScore - SLOW_DELTA * 2,
        MIN_SCORE,
        MAX_SCORE
      );
    } else {
      fromPref.preferenceScore = clamp(
        fromPref.preferenceScore - SLOW_DELTA,
        MIN_SCORE,
        MAX_SCORE
      );
    }
    profile.exercisePreferences[swap.fromExerciseId] = fromPref;

    const toPref =
      profile.exercisePreferences[swap.toExerciseId] ??
      ({
        exerciseId: swap.toExerciseId,
        exerciseName: swap.toExerciseName,
        preferenceScore: 0,
        completionCount: 0,
        skipCount: 0,
        failureCount: 0,
        successCount: 0,
        substitutionCount: 0,
        evidenceCount: 0,
      } satisfies ExercisePreference);

    toPref.evidenceCount += 1;
    toPref.lastObservedAt = result.completedAt;
    toPref.preferenceScore = clamp(
      toPref.preferenceScore + SLOW_DELTA,
      MIN_SCORE,
      MAX_SCORE
    );
    profile.exercisePreferences[swap.toExerciseId] = toPref;

    events.push(
      pushEvent(profile, {
        type: "exercise_substitution",
        sessionId: result.id,
        occurredAt: result.completedAt,
        exerciseId: swap.fromExerciseId,
        message: `${swap.kind} swap: ${swap.fromExerciseName} → ${swap.toExerciseName}`,
        weight: swap.kind === "dislike" ? 2 : 1,
      })
    );
  }

  profile.favouriteExercises = Object.values(profile.exercisePreferences)
    .filter((p) => p.evidenceCount >= MIN_EVIDENCE && p.preferenceScore >= 15)
    .sort((a, b) => b.preferenceScore - a.preferenceScore)
    .slice(0, 8)
    .map((p) => p.exerciseId);

  profile.avoidedExercises = Object.values(profile.exercisePreferences)
    .filter((p) => p.evidenceCount >= MIN_EVIDENCE && p.preferenceScore <= -15)
    .sort((a, b) => a.preferenceScore - b.preferenceScore)
    .slice(0, 8)
    .map((p) => p.exerciseId);

  for (const swap of swaps) {
    if (
      swap.kind === "dislike" &&
      !profile.avoidedExercises.includes(swap.fromExerciseId)
    ) {
      profile.avoidedExercises.push(swap.fromExerciseId);
    }
  }

  return events;
}

export function updateMovementProfile(
  profile: AthleteLearningProfile,
  outcomes: SessionExerciseOutcome[],
  result: CompletedSessionResult,
  state: AthleteState
): LearningEvent[] {
  const events: LearningEvent[] = [];

  for (const outcome of outcomes) {
    const pattern = outcome.pattern;
    const existing: MovementPreference = profile.movementPreferences[pattern] ?? {
      pattern,
      preferenceScore: 0,
      strengthScore: 50,
      qualityTrend: 0,
      exposureCount: 0,
      successCount: 0,
      struggleCount: 0,
      painOccurrences: 0,
      evidenceCount: 0,
    };

    existing.exposureCount += 1;
    existing.evidenceCount += 1;

    if (outcome.skipped || outcome.failedPrescription) {
      existing.struggleCount += 1;
      existing.qualityTrend = clamp(existing.qualityTrend - 1, -10, 10);
      if (existing.evidenceCount >= MIN_EVIDENCE) {
        existing.preferenceScore = clamp(existing.preferenceScore - SLOW_DELTA * 0.6, MIN_SCORE, MAX_SCORE);
      }
      events.push(
        pushEvent(profile, {
          type: "pattern_struggle",
          sessionId: result.id,
          occurredAt: result.completedAt,
          pattern,
          message: `Struggle observed on ${pattern}.`,
          weight: 0.65,
        })
      );
    } else {
      existing.successCount += 1;
      existing.qualityTrend = clamp(existing.qualityTrend + 1, -10, 10);
      existing.strengthScore = clamp(
        existing.strengthScore + (outcome.exceededPrescription ? 2 : 1),
        0,
        MAX_SCORE
      );
      if (existing.evidenceCount >= MIN_EVIDENCE) {
        existing.preferenceScore = clamp(
          existing.preferenceScore + SLOW_DELTA * 0.5,
          MIN_SCORE,
          MAX_SCORE
        );
      }
      events.push(
        pushEvent(profile, {
          type: "pattern_success",
          sessionId: result.id,
          occurredAt: result.completedAt,
          pattern,
          message: `Success on ${pattern}.`,
          weight: 0.45,
        })
      );
    }

    profile.movementPreferences[pattern] = existing;
  }

  if (hasShoulderPain(state)) {
    profile.painPatterns.shoulder = (profile.painPatterns.shoulder ?? 0) + 1;
    if ((profile.painPatterns.shoulder ?? 0) >= MIN_EVIDENCE) {
      if (!profile.compensations.includes("overhead_shoulder_stress")) {
        profile.compensations.push("overhead_shoulder_stress");
      }
    }
  }

  const kneePain = state.pain.knee;
  if (kneePain.hasPain && kneePain.severity >= 4) {
    profile.painPatterns.knee = (profile.painPatterns.knee ?? 0) + 1;
  }

  profile.preferredMovementPatterns = Object.values(profile.movementPreferences)
    .filter((p) => p && p.evidenceCount >= STRONG_EVIDENCE && p.preferenceScore >= 10)
    .sort((a, b) => (b?.preferenceScore ?? 0) - (a?.preferenceScore ?? 0))
    .map((p) => p!.pattern)
    .slice(0, 6);

  return events;
}

export function updateRecoveryProfile(
  profile: AthleteLearningProfile,
  result: CompletedSessionResult,
  outcomes: SessionExerciseOutcome[],
  state: AthleteState,
  adaptationFatigue?: number
): LearningEvent[] {
  const events: LearningEvent[] = [];
  const recovery = profile.recovery;
  const focus = sessionBodyFocus(outcomes);
  const completion = result.summary.completionRate;
  const duration = result.session.duration;

  recovery.observations += 1;

  const sleepFactor = state.sleepHours < 6 ? 1.2 : state.sleepHours >= 7 ? 0.9 : 1;
  const stressFactor = state.stress >= 7 ? 1.15 : 1;
  const sorenessFactor = state.soreness >= 7 ? 1.1 : 1;

  recovery.sleepSensitivity = weightedMovingAverage(
    recovery.sleepSensitivity,
    state.sleepHours < 6 ? 0.8 : 0.4,
    recovery.observations
  );
  recovery.stressSensitivity = weightedMovingAverage(
    recovery.stressSensitivity,
    state.stress >= 7 ? 0.75 : 0.4,
    recovery.observations
  );

  const baseRecovery = 48 * sleepFactor * stressFactor * sorenessFactor;

  recovery.typicalRecoveryHours = weightedMovingAverage(
    recovery.typicalRecoveryHours,
    baseRecovery,
    recovery.observations
  );

  if (focus === "upper") {
    recovery.recoveryAfterUpperBody = weightedMovingAverage(
      recovery.recoveryAfterUpperBody,
      baseRecovery * 0.85,
      recovery.observations
    );
  } else if (focus === "lower") {
    recovery.recoveryAfterLowerBody = weightedMovingAverage(
      recovery.recoveryAfterLowerBody,
      baseRecovery * 1.25,
      recovery.observations
    );
  } else if (focus === "sprint") {
    recovery.recoveryAfterSprint = weightedMovingAverage(
      recovery.recoveryAfterSprint,
      baseRecovery * 1.5,
      recovery.observations
    );
  } else if (focus === "power") {
    recovery.recoveryAfterPower = weightedMovingAverage(
      recovery.recoveryAfterPower,
      baseRecovery * 1.1,
      recovery.observations
    );
  }

  if (adaptationFatigue !== undefined) {
    recovery.fatigueAccumulationRate = weightedMovingAverage(
      recovery.fatigueAccumulationRate,
      adaptationFatigue / MAX_SCORE,
      recovery.observations
    );
  }

  recovery.readinessReliability = weightedMovingAverage(
    recovery.readinessReliability,
    completion >= 0.7 ? 0.7 : 0.4,
    recovery.observations
  );

  if (duration >= 60 && completion < 0.75) {
    events.push(
      pushEvent(profile, {
        type: "duration_preference",
        sessionId: result.id,
        occurredAt: result.completedAt,
        message: `Session ${duration} min with ${Math.round(completion * 100)}% completion — duration may be too long.`,
        weight: 0.8,
      })
    );
  }

  if (focus === "lower" && state.soreness >= 7 && recovery.observations >= MIN_EVIDENCE) {
    events.push(
      pushEvent(profile, {
        type: "recovery_observation",
        sessionId: result.id,
        occurredAt: result.completedAt,
        message: "Poor recovery markers after lower-body work.",
        weight: 0.85,
      })
    );
  }

  return events;
}

export function updateAdaptationProfile(
  profile: AthleteLearningProfile,
  outcomes: SessionExerciseOutcome[],
  result: CompletedSessionResult
): LearningEvent[] {
  const events: LearningEvent[] = [];
  const adaptation = profile.adaptation;
  adaptation.observations += 1;
  adaptation.lastUpdatedAt = result.completedAt;

  let positiveResponses = 0;
  let negativeResponses = 0;

  for (const outcome of outcomes) {
    const stimuli = inferStimuli(
      outcome,
      result.session.duration,
      result.summary.totalSets
    );

    for (const stimulus of stimuli) {
      const current = adaptation.stimulusResponse[stimulus] ?? 50;
      let delta = 0;

      if (outcome.exceededPrescription) {
        delta = SLOW_DELTA;
        positiveResponses += 1;
      } else if (outcome.failedPrescription || outcome.skipped) {
        delta = -SLOW_DELTA;
        negativeResponses += 1;
      } else if (outcome.completed) {
        delta = SLOW_DELTA * 0.3;
        positiveResponses += 1;
      }

      if (adaptation.observations >= MIN_EVIDENCE) {
        adaptation.stimulusResponse[stimulus] = clamp(current + delta, 0, MAX_SCORE);
      }

      if (Math.abs(delta) > 0 && adaptation.observations >= MIN_EVIDENCE) {
        events.push(
          pushEvent(profile, {
            type: "stimulus_response",
            sessionId: result.id,
            occurredAt: result.completedAt,
            stimulus,
            pattern: outcome.pattern,
            message: `${stimulus} stimulus ${delta > 0 ? "responded well" : "struggled"}.`,
            weight: 0.55,
          })
        );
      }
    }
  }

  if (adaptation.observations >= STRONG_EVIDENCE) {
    const ratio =
      positiveResponses + negativeResponses > 0
        ? positiveResponses / (positiveResponses + negativeResponses)
        : 0.5;

    let responderType: ResponderType = "average";
    if (ratio >= 0.72) responderType = "fast";
    else if (ratio <= 0.42) responderType = "slow";

    adaptation.responderType = responderType;
  }

  return events;
}

export function updateBehaviourProfile(
  profile: AthleteLearningProfile,
  result: CompletedSessionResult,
  outcomes: SessionExerciseOutcome[]
): LearningEvent[] {
  const events: LearningEvent[] = [];
  const behaviour = profile.behaviour;
  behaviour.sessionsObserved += 1;

  const summary = result.summary;
  const duration = result.session.duration;
  const day = dayOfWeek(result.completedAt);

  behaviour.sessionCompletionRate = weightedMovingAverage(
    behaviour.sessionCompletionRate,
    summary.completionRate,
    behaviour.sessionsObserved
  );

  behaviour.averageSessionMinutes = weightedMovingAverage(
    behaviour.averageSessionMinutes,
    duration,
    behaviour.sessionsObserved
  );

  if (summary.averageRPE !== undefined) {
    behaviour.averageRPE = weightedMovingAverage(
      behaviour.averageRPE ?? summary.averageRPE,
      summary.averageRPE,
      behaviour.sessionsObserved
    );
  }

  const total = outcomes.length || 1;
  const mobilityTotal = outcomes.filter(
    (o) => o.category === "mobility" || o.pattern === "mobility"
  ).length;
  const conditioningTotal = outcomes.filter(
    (o) => o.category === "conditioning" || o.pattern === "locomotion"
  ).length;

  const mobilityCompleted = outcomes.filter(
    (o) =>
      (o.category === "mobility" || o.pattern === "mobility") &&
      o.completed &&
      !o.skipped
  ).length;
  const conditioningCompleted = outcomes.filter(
    (o) =>
      (o.category === "conditioning" || o.pattern === "locomotion") &&
      o.completed &&
      !o.skipped
  ).length;

  if (mobilityTotal > 0) {
    behaviour.mobilityCompliance = weightedMovingAverage(
      behaviour.mobilityCompliance,
      mobilityCompleted / mobilityTotal,
      behaviour.sessionsObserved
    );
  }

  if (conditioningTotal > 0) {
    behaviour.conditioningCompliance = weightedMovingAverage(
      behaviour.conditioningCompliance,
      conditioningCompleted / conditioningTotal,
      behaviour.sessionsObserved
    );
  }

  behaviour.exerciseCompliance = weightedMovingAverage(
    behaviour.exerciseCompliance,
    outcomes.filter((o) => o.completed).length / total,
    behaviour.sessionsObserved
  );

  behaviour.consistencyScore = clamp(
    weightedMovingAverage(
      behaviour.consistencyScore,
      summary.completionRate * 100,
      behaviour.sessionsObserved
    ),
    0,
    MAX_SCORE
  );

  if (summary.completionRate >= 0.7) {
    const days = new Map(behaviour.preferredTrainingDays.map((d, i) => [d, i]));
    if (!days.has(day)) {
      behaviour.preferredTrainingDays = [...behaviour.preferredTrainingDays, day].slice(0, 5);
    }
  }

  if (duration >= 55 && summary.completionRate < 0.7 && behaviour.sessionsObserved >= MIN_EVIDENCE) {
    profile.preferredSessionDurationMinutes = Math.min(
      profile.preferredSessionDurationMinutes,
      Math.round(duration * summary.completionRate)
    );
    events.push(
      pushEvent(profile, {
        type: "duration_preference",
        sessionId: result.id,
        occurredAt: result.completedAt,
        message: `Preferred session duration adjusted toward ${profile.preferredSessionDurationMinutes} min.`,
        weight: 0.75,
      })
    );
  } else if (duration <= 50 && summary.completionRate >= 0.85) {
    profile.preferredSessionDurationMinutes = weightedMovingAverage(
      profile.preferredSessionDurationMinutes,
      duration,
      behaviour.sessionsObserved,
      0.1
    );
  }

  if (
    conditioningTotal > 0 &&
    conditioningCompleted === 0 &&
    behaviour.sessionsObserved >= MIN_EVIDENCE
  ) {
    events.push(
      pushEvent(profile, {
        type: "compliance_observation",
        sessionId: result.id,
        occurredAt: result.completedAt,
        message: "Conditioning skipped again.",
        weight: 0.7,
      })
    );
  }

  return events;
}

export function generateCoachInsights(
  profile: AthleteLearningProfile
): CoachInsight[] {
  const insights: CoachInsight[] = [];
  const now = new Date().toISOString();

  const powerResponse = profile.adaptation.stimulusResponse.power;
  if (
    powerResponse !== undefined &&
    powerResponse >= 65 &&
    profile.adaptation.observations >= STRONG_EVIDENCE
  ) {
    insights.push({
      id: `insight-power-${profile.sessionsProcessed}`,
      category: "adaptation",
      message: "This athlete consistently progresses with explosive work.",
      confidence: 0.75,
      evidenceCount: profile.adaptation.observations,
      createdAt: now,
      priority: 70,
      active: true,
    });
  }

  const highVolume = profile.adaptation.stimulusResponse.high_volume;
  if (
    highVolume !== undefined &&
    highVolume <= 35 &&
    profile.adaptation.observations >= STRONG_EVIDENCE
  ) {
    insights.push({
      id: `insight-volume-${profile.sessionsProcessed}`,
      category: "adaptation",
      message: "This athlete performs better with lower volume.",
      confidence: 0.7,
      evidenceCount: profile.adaptation.observations,
      createdAt: now,
      priority: 65,
      active: true,
    });
  }

  if (
    profile.preferredSessionDurationMinutes <= 48 &&
    profile.behaviour.sessionsObserved >= STRONG_EVIDENCE
  ) {
    const longStruggle = profile.events.filter(
      (e) => e.type === "duration_preference"
    ).length;
    if (longStruggle >= 2) {
      insights.push({
        id: `insight-duration-${profile.sessionsProcessed}`,
        category: "duration",
        message: `This athlete struggles when sessions exceed ${profile.preferredSessionDurationMinutes + 15} minutes.`,
        confidence: 0.72,
        evidenceCount: longStruggle,
        createdAt: now,
        priority: 68,
        active: true,
      });
    }
  }

  const landmine = Object.entries(profile.exercisePreferences).find(([id]) =>
    LANDMINE_PREFERRED_IDS.has(id)
  );
  const overhead = Object.entries(profile.exercisePreferences).find(([id]) =>
    SHOULDER_SENSITIVE_IDS.has(id)
  );
  if (
    landmine &&
    overhead &&
    landmine[1].evidenceCount >= MIN_EVIDENCE &&
    overhead[1].evidenceCount >= MIN_EVIDENCE &&
    landmine[1].preferenceScore > overhead[1].preferenceScore + 10
  ) {
    insights.push({
      id: `insight-landmine-${profile.sessionsProcessed}`,
      category: "exercise",
      message:
        "Landmine pressing is consistently better tolerated than overhead pressing.",
      confidence: 0.78,
      evidenceCount: landmine[1].evidenceCount + overhead[1].evidenceCount,
      createdAt: now,
      priority: 80,
      active: true,
    });
  }

  if (
    (profile.painPatterns.shoulder ?? 0) >= STRONG_EVIDENCE
  ) {
    insights.push({
      id: `insight-shoulder-pain-${profile.sessionsProcessed}`,
      category: "pain",
      message:
        "Recurring shoulder stress with overhead patterns — favour landmine and neutral-grip options.",
      confidence: 0.82,
      evidenceCount: profile.painPatterns.shoulder ?? 0,
      createdAt: now,
      priority: 90,
      active: true,
    });
  }

  const unilateral = profile.movementPreferences.lunge ?? profile.movementPreferences.step;
  if (
    unilateral &&
    unilateral.evidenceCount >= STRONG_EVIDENCE &&
    unilateral.successCount >= 6 &&
    unilateral.preferenceScore >= 15
  ) {
    insights.push({
      id: `insight-unilateral-${profile.sessionsProcessed}`,
      category: "movement",
      message: "This athlete responds well to unilateral progressions.",
      confidence: 0.74,
      evidenceCount: unilateral.evidenceCount,
      createdAt: now,
      priority: 72,
      active: true,
    });
  }

  if (
    profile.recovery.recoveryAfterLowerBody >= 66 &&
    profile.recovery.observations >= STRONG_EVIDENCE
  ) {
    insights.push({
      id: `insight-lower-recovery-${profile.sessionsProcessed}`,
      category: "recovery",
      message:
        "This athlete benefits from additional recovery after heavy lower-body sessions.",
      confidence: 0.7,
      evidenceCount: profile.recovery.observations,
      createdAt: now,
      priority: 75,
      active: true,
    });
  }

  if (
    profile.behaviour.conditioningCompliance < 0.45 &&
    profile.behaviour.sessionsObserved >= STRONG_EVIDENCE
  ) {
    insights.push({
      id: `insight-conditioning-skip-${profile.sessionsProcessed}`,
      category: "behaviour",
      message: "Conditioning is frequently skipped — low-interference options may improve compliance.",
      confidence: 0.68,
      evidenceCount: profile.behaviour.sessionsObserved,
      createdAt: now,
      priority: 60,
      active: true,
    });
  }

  if (profile.adaptation.responderType === "fast") {
    insights.push({
      id: `insight-responder-${profile.sessionsProcessed}`,
      category: "adaptation",
      message: "Fast responder — progression can advance when readiness is green.",
      confidence: 0.65,
      evidenceCount: profile.adaptation.observations,
      createdAt: now,
      priority: 55,
      active: true,
    });
  } else if (profile.adaptation.responderType === "slow") {
    insights.push({
      id: `insight-slow-responder-${profile.sessionsProcessed}`,
      category: "adaptation",
      message: "Slow responder — allow more time at each loading block before progressing.",
      confidence: 0.65,
      evidenceCount: profile.adaptation.observations,
      createdAt: now,
      priority: 55,
      active: true,
    });
  }

  return insights;
}

export function recommendExerciseBias(input: ExerciseBiasInput): number {
  const { profile, exerciseId, pattern, category, equipment, state } = input;

  if (maxPainSeverity(state) >= 7) return 0;

  let bias = 0;
  const pref = profile.exercisePreferences[exerciseId];
  if (pref && pref.evidenceCount >= MIN_EVIDENCE) {
    bias += pref.preferenceScore * 0.35;
  }

  if (profile.avoidedExercises.includes(exerciseId)) bias -= 25;
  if (profile.favouriteExercises.includes(exerciseId)) bias += 20;

  const movementPref = profile.movementPreferences[pattern];
  if (movementPref && movementPref.evidenceCount >= MIN_EVIDENCE) {
    bias += movementPref.preferenceScore * 0.15;
  }

  for (const equip of equipment) {
    if (profile.preferredEquipment.includes(equip)) bias += 3;
  }

  if (category === "conditioning" && profile.behaviour.conditioningCompliance < 0.5) {
    bias -= 8;
  }

  if (hasShoulderPain(state) && SHOULDER_SENSITIVE_IDS.has(exerciseId)) {
    bias -= 40;
  }
  if (hasShoulderPain(state) && LANDMINE_PREFERRED_IDS.has(exerciseId)) {
    bias += 15;
  }

  return clamp(Math.round(bias), -50, 50);
}

export function recommendMovementBias(input: MovementBiasInput): number {
  const { profile, pattern, state } = input;

  if (maxPainSeverity(state) >= 7) return 0;

  const pref = profile.movementPreferences[pattern];
  if (!pref || pref.evidenceCount < MIN_EVIDENCE) return 0;

  let bias = pref.preferenceScore * 0.25 + pref.qualityTrend * 2;

  if (pattern === "push" && (profile.painPatterns.shoulder ?? 0) >= MIN_EVIDENCE) {
    bias -= 15;
  }

  if (UNILATERAL_PATTERNS.includes(pattern) && pref.successCount >= STRONG_EVIDENCE) {
    bias += 12;
  }

  return clamp(Math.round(bias), -40, 40);
}

export function recommendRecoveryBias(input: RecoveryBiasInput): number {
  const { profile, state, sessionType } = input;

  if (maxPainSeverity(state) >= 6) return 20;

  let bias = 0;

  if (state.sleepHours < 6) {
    bias += 10 * profile.recovery.sleepSensitivity;
  }
  if (state.stress >= 7) {
    bias += 8 * profile.recovery.stressSensitivity;
  }
  if (state.soreness >= 7) {
    bias += 6;
  }

  if (sessionType === "lower" && profile.recovery.recoveryAfterLowerBody >= 60) {
    bias += 12;
  }
  if (sessionType === "sprint" && profile.recovery.recoveryAfterSprint >= 66) {
    bias += 15;
  }
  if (sessionType === "power" && profile.recovery.recoveryAfterPower >= 54) {
    bias += 8;
  }

  if (profile.recovery.fatigueAccumulationRate >= 0.65) {
    bias += 10;
  }

  return clamp(Math.round(bias), 0, 40);
}

export function recommendBlueprintBias(input: BlueprintBiasInput): number {
  const { profile, blueprintId, state } = input;

  if (maxPainSeverity(state) >= 7) return -20;

  let bias = 0;

  if (profile.adaptation.responderType === "fast" && blueprintId === "performance") {
    bias += 8;
  }
  if (profile.adaptation.responderType === "slow" && blueprintId === "performance") {
    bias -= 10;
  }

  const powerResponse = profile.adaptation.stimulusResponse.power ?? 50;
  const volumeResponse = profile.adaptation.stimulusResponse.high_volume ?? 50;

  if (blueprintId === "hybrid" && powerResponse >= 60) bias += 6;
  if (blueprintId === "hypertrophy" && volumeResponse < 40) bias -= 8;
  if (blueprintId === "longevity" && profile.recovery.fatigueAccumulationRate >= 0.6) {
    bias += 10;
  }

  return clamp(Math.round(bias), -25, 25);
}

function buildRecommendations(
  profile: AthleteLearningProfile,
  state: AthleteState
): LearningRecommendation[] {
  const recs: LearningRecommendation[] = [];

  for (const exerciseId of profile.favouriteExercises.slice(0, 3)) {
    recs.push({
      kind: "prefer_exercise",
      target: exerciseId,
      bias: 20,
      message: `Favour ${profile.exercisePreferences[exerciseId]?.exerciseName ?? exerciseId} based on history.`,
      priority: 55,
    });
  }

  for (const exerciseId of profile.avoidedExercises.slice(0, 3)) {
    recs.push({
      kind: "avoid_exercise",
      target: exerciseId,
      bias: -25,
      message: `Reduce exposure to ${profile.exercisePreferences[exerciseId]?.exerciseName ?? exerciseId}.`,
      priority: 70,
    });
  }

  if (profile.preferredSessionDurationMinutes > 0) {
    recs.push({
      kind: "duration_cap",
      bias: profile.preferredSessionDurationMinutes,
      message: `Target session length near ${Math.round(profile.preferredSessionDurationMinutes)} minutes.`,
      priority: 60,
    });
  }

  for (const insight of profile.insights.filter((i) => i.active).slice(0, 3)) {
    recs.push({
      kind: "insight",
      message: insight.message,
      bias: insight.priority,
      priority: insight.priority,
    });
  }

  for (const pattern of profile.preferredMovementPatterns.slice(0, 2)) {
    recs.push({
      kind: "movement_bias",
      target: pattern,
      bias: recommendMovementBias({ profile, pattern, state }),
      message: `Movement bias toward ${pattern}.`,
      priority: 50,
    });
  }

  return recs.sort((a, b) => b.priority - a.priority);
}

export function processLearning(input: LearningSessionInput): LearningOutcome {
  const {
    athlete,
    state,
    progress,
    result,
    adaptation,
    exerciseOutcomes: providedOutcomes,
  } = input;

  const profile =
    progress.learning ?? createDefaultLearningProfile(athlete.id);

  if (profile.sessionsProcessed > 0) {
    decayProfile(profile);
  }

  const outcomes = providedOutcomes ?? analyzeOutcomes(result);
  const allEvents: LearningEvent[] = [];

  allEvents.push(
    ...updateExercisePreferences(profile, result, outcomes, state)
  );
  allEvents.push(...updateExerciseSubstitutions(profile, result));
  allEvents.push(...updateMovementProfile(profile, outcomes, result, state));
  allEvents.push(
    ...updateRecoveryProfile(
      profile,
      result,
      outcomes,
      state,
      adaptation?.fatigue
    )
  );
  allEvents.push(...updateAdaptationProfile(profile, outcomes, result));
  allEvents.push(...updateBehaviourProfile(profile, result, outcomes));

  profile.sessionsProcessed += 1;
  profile.lastLearnedAt = result.completedAt;

  const newInsights = generateCoachInsights(profile);

  const existingIds = new Set(profile.insights.map((i) => i.message));
  for (const insight of newInsights) {
    if (!existingIds.has(insight.message)) {
      profile.insights = [insight, ...profile.insights].slice(0, 30);
    }
  }

  const recommendations = buildRecommendations(profile, state);
  const messages: string[] = [];

  if (profile.sessionsProcessed >= MIN_EVIDENCE && newInsights.length > 0) {
    messages.push(`Learning: ${newInsights[0].message}`);
  } else if (profile.sessionsProcessed < MIN_EVIDENCE) {
    messages.push(
      `Learning profile building (${profile.sessionsProcessed}/${MIN_EVIDENCE} sessions before insights activate).`
    );
  }

  return {
    profile,
    newInsights,
    recommendations,
    events: allEvents,
    messages,
  };
}
