import type { Athlete } from "../types/athlete";
import type { AthleteOnboardingSnapshot } from "../types/athleteProgress";
import type { AthleteLearningProfile } from "../types/learning";
import type { TrainingSession } from "../types/session";
import type { AthleteState } from "../types/state";
import type { TrainingObjective } from "../types/objectives";
import type { ExercisePerformanceRecord, CompletedSessionResult } from "../types/sessionResult";
import type { SessionExercise } from "../types/sessionExercise";
import type { MissedSessionRecord, TrainingDebt } from "../types/trainingDebt";
import { getBlueprintForMission } from "../data/sessionBlueprints";
import { resolveSessionBlueprint } from "./goalSessionBlueprint";
import {
  buildExerciseDeprioritizeSet,
  resolveExerciseMemoryPolicy,
} from "./recentExercises";
import { activeCompetitionTarget } from "../types/competition";
import type { SessionBuildContext } from "../types/blockSession";
import type { MovementPriorityRank } from "../types/movement";
import { canonicalPattern } from "../types/movement";
import type { WeekPatternStress } from "./weekMissionOrdering";
import { calculateReadiness, resolveDeloadReadiness } from "./readiness";
import { prescribeSession } from "./prescriptionEngine";
import { buildPainActivationBlock, painContraindications } from "./painAdaptation";
import { selectTrainingBlueprint } from "./blueprintEngine";
import { getRankedRequirementsForAthlete } from "./movementEngine";
import {
  deriveExerciseSelectionLimits,
  selectExercisesForBlueprint,
  selectExerciseForRequirement,
} from "./exerciseSelector";
import type { TrainingIntent } from "../types/intent";
import type { BlueprintId, MovementRequirement } from "../types/movement";
import type { PrescriptionSlot } from "../types/prescription";
import {
  estimateSessionMinutes,
  fillSessionToTimeBudget,
  fitSessionToTimeBudget,
} from "./sessionDensity";
import {
  calculateTrainingDebt,
  explainTrainingDebt,
  applyDebtToMovementPriority,
  applyDebtToMissionPriority,
  debtFillerPriorities,
} from "./trainingDebtEngine";
import type { SessionComponent } from "../types/sessionBlueprint";
import { buildFoundationWeekSession } from "./foundationWeekSession";
import { shouldUseFoundationWeek, completedFoundationSessions } from "./foundationWeekProgress";
import { foundationWeekTreeLevelCap } from "./movementTreeEngine";
import { enrichSessionExercises } from "./sessionCoaching";
import { assembleSessionExercises } from "./sessionAssembly";
import { returningAfterMissedSession } from "./missedSessionEvents";
import { buildRecoveryDaySession } from "./recoveryDaySession";

type BuildSessionInput = {
  evaluatedAt?: string;
  athlete: Athlete;
  state: AthleteState;
  mission: TrainingObjective;
  exercisePerformance?: Record<string, ExercisePerformanceRecord>;
  objectives?: TrainingObjective[];
  sessionHistory?: CompletedSessionResult[];
  missedSessions?: MissedSessionRecord[];
  persistedDebt?: TrainingDebt[];
  onboarding?: AthleteOnboardingSnapshot;
  foundationSessionsCompleted?: number;
  excludeExerciseIds?: Set<string>;
  buildContext?: SessionBuildContext;
  patternStress?: WeekPatternStress;
  learningProfile?: AthleteLearningProfile;
  readinessOverride?: ReturnType<typeof calculateReadiness>;
};

function applyPatternStressToMovementPriorities(
  priorities: MovementPriorityRank[],
  stress: WeekPatternStress
): MovementPriorityRank[] {
  if (Object.keys(stress).length === 0) return priorities;

  return priorities
    .map((requirement) => {
      const pattern = canonicalPattern(requirement.pattern);
      const load = stress[pattern] ?? 0;
      if (load <= 0) return requirement;
      const multiplier = Math.max(0.35, 1 - load * 0.12);
      return { ...requirement, score: requirement.score * multiplier };
    })
    .sort((a, b) => b.score - a.score);
}

export type BuiltSession = {
  session: TrainingSession;
  reasons: string[];
};

function buildEmergencySession({
  athlete,
  state,
  readiness,
  mission,
  blueprintId,
  missionIntent,
  exercisePerformance,
  limits,
  competitionPhase,
}: {
  athlete: Athlete;
  state: AthleteState;
  readiness: ReturnType<typeof calculateReadiness>;
  mission: TrainingObjective;
  blueprintId: BlueprintId;
  missionIntent: TrainingIntent;
  exercisePerformance: Record<string, ExercisePerformanceRecord>;
  limits: ReturnType<typeof deriveExerciseSelectionLimits>;
  competitionPhase?: import("../types/competition").CompetitionPhase;
}): SessionExercise[] {
  // Try the original mission's patterns at the existing safety ceiling.
  // Do not silently prescribe upper-body work for a failed aerobic/lower mission.
  const missionPatterns: Partial<Record<TrainingIntent, Array<{pattern: MovementRequirement["pattern"]; quality: MovementRequirement["qualities"][number]; category: import("../types/exercise").ExerciseCategory}>>> = {
    develop_lower_force: [{ pattern: "squat", quality: "strength", category: "strength" }, { pattern: "hinge", quality: "strength", category: "strength" }],
    develop_upper_force: [{ pattern: "push", quality: "strength", category: "strength" }, { pattern: "pull", quality: "strength", category: "strength" }],
    develop_power: [{ pattern: "jump", quality: "power", category: "power" }, { pattern: "throw", quality: "power", category: "power" }],
    develop_capacity: [{ pattern: "locomotion", quality: "endurance", category: "conditioning" }],
    improve_mobility: [{ pattern: "mobility", quality: "mobility", category: "mobility" }],
    restore_recovery: [{ pattern: "mobility", quality: "mobility", category: "mobility" }],
  };
  const patterns = readiness.status === "red" && !["develop_capacity", "improve_mobility", "restore_recovery"].includes(missionIntent) ? [] : missionPatterns[missionIntent] ?? [];
  const fallbackRequirements = patterns.map(({ pattern, quality, category }) => ({
    requirement: { id: "fallback-" + pattern, pattern, qualities: [quality], intent: missionIntent,
      priority: "required" as const, componentKind: category === "strength" ? "strength" as const : category === "power" ? "power" as const : category === "conditioning" ? "conditioning" as const : "mobility" as const, rationale: "Mission-specific fallback" },
    category,
  }));

  const usedIds = new Set<string>();
  const slots: PrescriptionSlot[] = [];

  for (const { requirement, category } of fallbackRequirements) {
    const selection = selectExerciseForRequirement(requirement, {
      athlete,
      state,
      readiness,
      blueprintId,
      missionIntent,
      maxJointStress: limits.maxJointStress,
      maxDifficulty: limits.maxDifficulty,
      excludeExerciseIds: usedIds,
      preventProgression: competitionPhase === "taper",
      excludeContraindications: [...painContraindications(state), ...athlete.injuries.map(injury => injury.area as import("../types/exercise").Contraindication)],
    }, { category });

    if (!selection.exercise) continue;

    usedIds.add(selection.exercise.id);
    slots.push({
      exercise: selection.exercise,
      requirement,
      selectionReason: selection.reasons.join(" "),
    });
  }

  if (slots.length === 0) return [];

  return prescribeSession({
    blueprintId,
    athlete,
    state,
    readiness,
    mission,
    slots,
    exercisePerformance,
    competitionPhase,
  }).exercises;
}

function sortComponentsByDebtPriority(
  components: SessionComponent[],
  priorityKinds: SessionComponent["kind"][]
): SessionComponent[] {
  const order = new Map(priorityKinds.map((kind, index) => [kind, index]));
  return [...components].sort((a, b) => {
    const aRank = order.get(a.kind) ?? 99;
    const bRank = order.get(b.kind) ?? 99;
    return aRank - bRank;
  });
}

export function buildSession({
  evaluatedAt,
  athlete,
  state,
  mission,
  exercisePerformance = {},
  objectives = [],
  sessionHistory = [],
  missedSessions = [],
  persistedDebt = [],
  onboarding,
  foundationSessionsCompleted = completedFoundationSessions(sessionHistory, evaluatedAt),
  excludeExerciseIds: extraExcludeIds,
  buildContext,
  patternStress = {},
  learningProfile,
  readinessOverride,
}: BuildSessionInput): BuiltSession {
  const evaluation = evaluatedAt ? new Date(evaluatedAt) : new Date();
  const now = Number.isFinite(evaluation.getTime()) ? evaluation : new Date();
  const competition = activeCompetitionTarget(buildContext?.competition ?? onboarding?.competition, now);
  buildContext = { ...buildContext, competition };
  const taper = competition?.phase === "taper";
  const baseBlueprint = getBlueprintForMission(mission.id);
  const resolvedBlueprint = resolveSessionBlueprint(
    athlete,
    mission,
    baseBlueprint,
    buildContext
  );
  const sessionBlueprint = resolvedBlueprint.blueprint;
  const readiness = resolveDeloadReadiness(readinessOverride ?? calculateReadiness(state), state, sessionHistory, evaluatedAt);
  if (mission.id === "recovery-movement") {
    const recovery = buildRecoveryDaySession({ athlete, state, sessionHistory, readiness, evaluatedAt });
    return { ...recovery, session: { ...recovery.session, isDeloadSession: readiness.deloadRequired === true || taper, competitionPhase: competition?.phase } };
  }
  const blueprintAssignment = selectTrainingBlueprint(
    athlete, state, readiness.status, onboarding, foundationSessionsCompleted
  );
  const foundationWeekActive = shouldUseFoundationWeek(onboarding, foundationSessionsCompleted);

  if (onboarding && foundationWeekActive && readiness.status !== "red" && !readiness.deloadRequired && !taper) {
    const foundationSession = buildFoundationWeekSession({
      athlete,
      state,
      mission,
      onboarding,
      readinessOverride: readiness,
      sessionsCompleted: foundationSessionsCompleted,
      blueprintId: blueprintAssignment.blueprintId,
      exercisePerformance,
    });

    if (foundationSession) {
      return {
        session: foundationSession.session,
        reasons: [
          ...foundationSession.reasons,
          ...blueprintAssignment.reasons,
          "Foundation Week path — gold-standard starter exercises pinned.",
        ],
      };
    }
  }

  const baseMovementPriorities = getRankedRequirementsForAthlete(athlete, state, {
    missionIntent: sessionBlueprint.mission,
    blueprintId: blueprintAssignment.blueprintId,
    readiness: readiness.status,
  });

  const debtSnapshot = calculateTrainingDebt({
    athlete,
    state,
    readiness,
    blueprintId: blueprintAssignment.blueprintId,
    objectives: objectives.length > 0 ? objectives : [mission],
    movementRequirements: baseMovementPriorities,
    currentMissionId: mission.id,
    history: {
      completedSessions: sessionHistory,
      evaluatedAt,
      missedSessions,
      persistedDebt,
    },
  });

  const movementPriorities = applyPatternStressToMovementPriorities(
    applyDebtToMovementPriority(baseMovementPriorities, debtSnapshot, {
      readiness,
      state,
    }),
    patternStress
  );

  const missionDebt = applyDebtToMissionPriority(debtSnapshot, {
    missionId: mission.id,
    missionIntent: mission.intent,
    readiness,
    state,
  });

  const limits = deriveExerciseSelectionLimits(athlete, state, {
    readinessOverride: readiness,
    foundationWeekActive,
  });

  const reasons: string[] = [
    `Mission selected: ${mission.name}.`,
    `Blueprint applied: ${sessionBlueprint.name}.`,
    `Training strategy: ${blueprintAssignment.blueprintId} (${Math.round(blueprintAssignment.confidence * 100)}% confidence).`,
    `Readiness calculated at ${readiness.score}/100 (${readiness.status}).`,
    ...blueprintAssignment.reasons,
    ...explainTrainingDebt(debtSnapshot),
    ...missionDebt.reasons,
  ];

  if (taper) reasons.push("Competition taper — reduced working volume, no load progression or extra filler. Readiness and pain restrictions remain in force.");
  if (readiness.deloadRequired) reasons.push("Deload — supplementary volume reduced, no load progression; normal safety limits remain in force.");

  if (blueprintAssignment.downgradedFrom) {
    reasons.push(
      `Strategy temporarily downgraded from ${blueprintAssignment.downgradedFrom}.`
    );
  }

  if (blueprintAssignment.warnings.length > 0) {
    reasons.push(...blueprintAssignment.warnings);
  }

  if (movementPriorities.length > 0) {
    const topPatterns = movementPriorities
      .slice(0, 4)
      .map((r) => r.pattern)
      .join(", ");
    reasons.push(`Movement priorities today: ${topPatterns}.`);
  }

  if (foundationWeekActive) {
    const treeCap = foundationWeekTreeLevelCap(athlete.trainingAge);
    for (const requirement of movementPriorities) {
      if (
        requirement.maxProgressionLevel === undefined ||
        requirement.maxProgressionLevel > treeCap
      ) {
        requirement.maxProgressionLevel = treeCap;
      }
    }
    reasons.push(
      `Foundation Week progression cap applied — tree level ≤ ${treeCap}.`
    );
  }

  const activation = buildPainActivationBlock({ state, athlete, readiness });
  reasons.push(...activation.reasons);

  const missedReturn = returningAfterMissedSession(missedSessions, sessionHistory, evaluatedAt && Number.isFinite(Date.parse(evaluatedAt)) ? new Date(evaluatedAt) : new Date());
  if (missedReturn) reasons.push("Returning after missed training — preserve primary work and omit low-priority accessories and filler.");
  const recoveryMission = ["develop_capacity", "improve_mobility", "restore_recovery"].includes(mission.intent);
  const coreComponents = sessionBlueprint.components.filter(c => {
    if (c.filler || (readiness.deloadRequired && c.optional)) return false;
    // Keep the programmed core, carry and main strength/power patterns unless optional.
    if (missedReturn && (c.kind === "accessory" || (c.optional && ["core", "carry", "single_leg", "posterior_chain"].includes(c.kind)))) return false;
    // A recovery deload must not become a full-strength accessory circuit.
    if (readiness.deloadRequired && recoveryMission &&
        !["warmup", "mobility", "conditioning"].includes(c.kind)) return false;
    return true;
  });
  let fillerComponents = sessionBlueprint.components.filter((c) => c.filler);

  const fillerPriority = debtFillerPriorities(debtSnapshot, readiness);
  if (fillerPriority.length > 0) {
    fillerComponents = sortComponentsByDebtPriority(fillerComponents, fillerPriority);
    reasons.push(
      `Filler priority adjusted for training debt: ${fillerPriority.join(", ")}.`
    );
  }

  const memoryPolicy = resolveExerciseMemoryPolicy(
    buildContext?.blockContext?.weekInBlock ?? 1
  );
  const adaptation = buildContext?.adaptation;
  const evaluatedTime = evaluatedAt ? Date.parse(evaluatedAt) : NaN;
  const deprioritizeExerciseIds = buildExerciseDeprioritizeSet(sessionHistory, {
    now: Number.isFinite(evaluatedTime) ? new Date(evaluatedTime) : undefined,
    sameWeekOnly: memoryPolicy.sameWeekOnly,
    withinDays: memoryPolicy.withinDays,
    maxSessions: adaptation?.backToBack ? 2 : memoryPolicy.maxSessions,
    extraIds: new Set([
      ...(extraExcludeIds ?? []),
      ...(adaptation?.deprioritizeExerciseIds ?? []),
    ]),
  });

  for (const id of adaptation?.excludeExerciseIds ?? []) {
    deprioritizeExerciseIds.add(id);
  }

  const excludeExerciseIds = new Set([
    ...(extraExcludeIds ?? []),
    ...(adaptation?.excludeExerciseIds ?? []),
  ]);

  if (Object.keys(patternStress).length > 0) {
    const stressed = Object.entries(patternStress)
      .filter(([, load]) => (load ?? 0) > 0)
      .map(([pattern]) => pattern)
      .slice(0, 3)
      .join(", ");
    reasons.push(`Fatigue-aware rotation — deprioritising patterns already loaded: ${stressed}.`);
  }

  if (deprioritizeExerciseIds.size > 0) {
    reasons.push(
      `Exercise variety: ${deprioritizeExerciseIds.size} movement(s) deprioritised from earlier this week.`
    );
  }

  if (adaptation?.backToBack) {
    reasons.push(
      adaptation.trimVolume
        ? "Back-to-back training — yesterday's exercises rotated out and volume trimmed."
        : "Back-to-back training — yesterday's main exercises rotated out."
    );
  }

  const selectionBase = {
    athlete,
    state,
    readiness,
    mission,
    blueprintId: blueprintAssignment.blueprintId,
    missionIntent: sessionBlueprint.mission,
    movementRequirements: movementPriorities,
    exercisePerformance,
    maxJointStress: limits.maxJointStress,
    maxDifficulty: limits.maxDifficulty,
    deprioritizeExerciseIds,
    excludeExerciseIds,
    learningProfile,
    preventProgression: taper,
  };

  const coreSelection = selectExercisesForBlueprint({
    ...selectionBase,
    sessionComponents: coreComponents,
  });
  reasons.push(...coreSelection.reasons);

  const corePrescription = prescribeSession({
    blueprintId: blueprintAssignment.blueprintId,
    athlete,
    state,
    readiness,
    mission,
    slots: coreSelection.slots,
    exercisePerformance,
    competitionPhase: buildContext?.competition?.phase,
    backToBackVolumeTrim: adaptation?.trimVolume,
  });
  reasons.push(...corePrescription.prescriptionReasons);

  let exercises = corePrescription.exercises;

  if (exercises.length === 0) {
    reasons.push(
      "Movement requirements produced no exercises — trying mission-specific safe alternatives."
    );
    exercises = buildEmergencySession({
      athlete,
      state,
      readiness,
      mission,
      blueprintId: blueprintAssignment.blueprintId,
      missionIntent: sessionBlueprint.mission,
      exercisePerformance,
      limits,
      competitionPhase: competition?.phase,
    });
  }

  const targetMinutes = Math.round(state.availableMinutes * 0.85);
  let estimated = estimateSessionMinutes(exercises);

  if (
    estimated < targetMinutes &&
    readiness.status !== "red" && !readiness.deloadRequired && !missedReturn && !taper &&
    state.availableMinutes >= 45
  ) {
    const fillerSelection = selectExercisesForBlueprint({
      ...selectionBase,
      sessionComponents: fillerComponents,
    });
    reasons.push(...fillerSelection.reasons);

    const usedIds = new Set(exercises.map((e) => e.exercise.id));
    const fillerSlots = fillerSelection.slots.filter(
      (slot) => !usedIds.has(slot.exercise.id)
    );

    if (fillerSlots.length > 0) {
      const fillerPrescription = prescribeSession({
        blueprintId: blueprintAssignment.blueprintId,
        athlete,
        state,
        readiness,
        mission,
        slots: fillerSlots,
        exercisePerformance,
        competitionPhase: buildContext?.competition?.phase,
        backToBackVolumeTrim: adaptation?.trimVolume,
      });
      reasons.push(...fillerPrescription.prescriptionReasons);

      for (const entry of fillerPrescription.exercises) {
        if (estimated >= targetMinutes) break;
        if (usedIds.has(entry.exercise.id)) continue;
        if (estimated + (entry.prescription.estimatedMinutes ?? 5) > state.availableMinutes) continue;
        exercises.push({ ...entry, slotPriority: "filler" });
        usedIds.add(entry.exercise.id);
        estimated += entry.prescription.estimatedMinutes ?? 5;
      }
    }
  }

  const density = missedReturn || taper ? { exercises, reasons: [] } : fillSessionToTimeBudget({
    exercises,
    state,
    athlete,
    missionIntent: sessionBlueprint.mission,
    readiness,
    exercisePerformance,
    maxJointStress: limits.maxJointStress,
    maxDifficulty: limits.maxDifficulty,
  });
  exercises = density.exercises;
  reasons.push(...density.reasons);

  if (resolvedBlueprint.archetypeNote) {
    reasons.push(resolvedBlueprint.archetypeNote);
  }
  if (resolvedBlueprint.phaseNote) {
    reasons.push(resolvedBlueprint.phaseNote);
  }

  const assembled = assembleSessionExercises({
    exercises,
    athlete,
    state,
    readiness,
    mission,
    painActivation: activation.exercises,
    buildContext,
    blueprintMeta: {
      archetypeNote: resolvedBlueprint.archetypeNote,
      phaseNote: resolvedBlueprint.phaseNote,
    },
  });
  exercises = enrichSessionExercises(assembled.exercises);
  reasons.push(...assembled.reasons);

  const fitted = fitSessionToTimeBudget(exercises, state.availableMinutes);
  exercises = fitted.exercises;
  reasons.push(...fitted.reasons);
  const sessionMinutes = estimateSessionMinutes(exercises);

  reasons.push(
    `Session built for ${state.availableMinutes} available minutes.`,
    `${exercises.length} prescriptions selected from movement requirements (~${sessionMinutes} min of work).`,
    `Pipeline: blueprint → movement → exercise selection → prescription → prep assembly.`,
    `Training debt applied — safety and readiness override debt boosts.`
  );

  const weekNum = buildContext?.blockContext?.weekInBlock ?? 1;
  const dayNum = buildContext?.blockContext?.dayOfWeek ?? 1;

  return {
    session: {
      id: `generated-${mission.id}-w${weekNum}-d${dayNum}`,
      week: weekNum,
      day: dayNum,
      title: `${athlete.name}'s ${sessionBlueprint.name}`,
      mission: `Today we are focusing on ${mission.name}.`,
      duration: sessionMinutes,
      isDeloadSession: readiness.deloadRequired === true || taper,
      competitionPhase: competition?.phase,
      focus: [mission.name, sessionBlueprint.name, "coach-built"],
      exercises,
      sessionIntro: assembled.sessionIntro,
      prepFocus: assembled.prepFocus,
      sessionNarrative: assembled.sessionNarrative,
    },
    reasons,
  };
}
