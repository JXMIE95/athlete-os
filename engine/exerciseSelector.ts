import type { Athlete } from "../types/athlete";
import type {
  Contraindication,
  Equipment,
  Exercise,
  ExerciseCategory,
} from "../types/exercise";
import type { TrainingIntent } from "../types/intent";
import type { BlueprintId } from "../types/movement";
import {
  canonicalPattern,
  type MovementPriorityRank,
  type MovementRequirement,
} from "../types/movement";
import type { SessionComponent } from "../types/sessionBlueprint";
import type { PrescriptionSlot } from "../types/prescription";
import type { ExercisePerformanceRecord } from "../types/sessionResult";
import type { AthleteState } from "../types/state";
import type { TrainingObjective } from "../types/objectives";
import type { AthleteLearningProfile } from "../types/learning";
import { recommendExerciseBias } from "./learningEngine";
import { EXERCISES } from "../data/exerciseLibrary";
import { painContraindications } from "./painAdaptation";
import type { ExerciseSearchCriteria } from "./exerciseSearch";
import type { ReadinessReport } from "./readiness";

import {
  resolveExercise,
  graphHasContraindication,
  graphHasEquipment,
  graphJointStressOk,
  graphMeetsRequirementStress,
  graphMatchesBlueprint,
  graphMatchesIntent,
  graphPatternMatches,
} from "./exerciseGraph";
import type { ExerciseGraphNode } from "../types/exerciseGraph";
import { TRAINING_AGE_DIFFICULTY_CEILING, explosiveRestriction, noAdditionalJointStress } from "./exerciseLimits";
export { deriveExerciseSelectionLimits } from "./exerciseLimits";

export type ExerciseSelectionContext = {
  athlete: Athlete;
  state: AthleteState;
  readiness: ReadinessReport;
  blueprintId: BlueprintId;
  missionIntent: TrainingIntent;
  maxJointStress?: ExerciseSearchCriteria["maxJointStress"];
  maxDifficulty?: number;
  excludeContraindications?: Contraindication[];
  excludeExerciseIds?: Set<string>;
  deprioritizeExerciseIds?: Set<string>;
  learningProfile?: AthleteLearningProfile;
  preventProgression?: boolean;
  exercisePerformance?: Record<string, ExercisePerformanceRecord>;
};

export type RankedExerciseCandidate = {
  exercise: Exercise;
  score: number;
  factors: string[];
};

export type ExerciseSelectionResult = {
  exercise?: Exercise;
  requirement: MovementRequirement;
  reasons: string[];
  relaxed: string[];
  candidateCount: number;
  topCandidates: RankedExerciseCandidate[];
};

export type BlueprintExerciseSelectionInput = {
  athlete: Athlete;
  state: AthleteState;
  readiness: ReadinessReport;
  mission: TrainingObjective;
  blueprintId: BlueprintId;
  missionIntent: TrainingIntent;
  movementRequirements: MovementPriorityRank[];
  sessionComponents: SessionComponent[];
  exercisePerformance?: Record<string, ExercisePerformanceRecord>;
  maxJointStress?: ExerciseSearchCriteria["maxJointStress"];
  maxDifficulty?: number;
  deprioritizeExerciseIds?: Set<string>;
  excludeExerciseIds?: Set<string>;
  learningProfile?: AthleteLearningProfile;
  preventProgression?: boolean;
};

export type BlueprintExerciseSelectionOutput = {
  slots: PrescriptionSlot[];
  reasons: string[];
  skippedSlots: string[];
};

const TRANSFER_QUALITIES: ExerciseGraphNode["primaryAthleticQuality"][] = [
  "strength",
  "power",
  "skill",
  "mobility",
];

function graphFor(exercise: Exercise): ExerciseGraphNode {
  return resolveExercise(exercise).graph;
}


function patternMatches(
  a: MovementRequirement["pattern"],
  b: MovementRequirement["pattern"]
): boolean {
  if (a === b) return true;
  return canonicalPattern(a) === canonicalPattern(b);
}

function hasEquipment(
  graph: ExerciseGraphNode,
  available: Equipment[]
): boolean {
  return graphHasEquipment(graph, available);
}

function jointStressOk(
  graph: ExerciseGraphNode,
  maxJointStress?: ExerciseSearchCriteria["maxJointStress"]
): boolean {
  return graphJointStressOk(graph, maxJointStress);
}

function contraindicationConflict(
  graph: ExerciseGraphNode,
  excluded?: Contraindication[]
): boolean {
  return graphHasContraindication(graph, excluded);
}

function buildSelectionContext(
  input: Omit<BlueprintExerciseSelectionInput, "sessionComponents" | "movementRequirements">,
  excludeExerciseIds: Set<string>
): ExerciseSelectionContext {
  const injuryContraindications = input.athlete.injuries
    .filter((injury) => injury.severity >= 6)
    .map((injury) => injury.area as Contraindication);

  return {
    athlete: input.athlete,
    state: input.state,
    readiness: input.readiness,
    blueprintId: input.blueprintId,
    missionIntent: input.missionIntent,
    maxJointStress: input.maxJointStress,
    maxDifficulty: input.maxDifficulty,
    excludeContraindications: [
      ...painContraindications(input.state),
      ...injuryContraindications,
    ],
    excludeExerciseIds,
    deprioritizeExerciseIds: input.deprioritizeExerciseIds,
    learningProfile: input.learningProfile,
    preventProgression: input.preventProgression,
    exercisePerformance: input.exercisePerformance,
  };
}

function requirementFromComponent(
  component: SessionComponent,
  missionIntent: TrainingIntent
): MovementRequirement {
  return {
    id: `component-${component.kind}-${component.movementPattern ?? "any"}`,
    pattern: component.movementPattern ?? "locomotion",
    qualities: ["stability"],
    intent: component.searchIntent ?? missionIntent,
    priority: component.optional || component.filler ? "optional" : "required",
    rationale: `Session slot: ${component.kind}`,
    componentKind: component.kind,
  };
}

function scoreExercise(
  exercise: Exercise,
  requirement: MovementRequirement,
  context: ExerciseSelectionContext,
  options?: { category?: ExerciseCategory; requirementRankScore?: number }
): RankedExerciseCandidate {
  const graph = graphFor(exercise);
  const factors: string[] = [];
  const restriction = explosiveRestriction(exercise, graph, context.state, context.readiness);
  if (restriction) return { exercise, score: -1000, factors: [restriction] };
  if (["develop_capacity", "improve_mobility", "restore_recovery"].includes(context.missionIntent) &&
      (graph.prescriptionCategory === "power" || ["sprint", "jump", "throw", "change_direction", "decelerate", "land"].includes(exercise.movementPattern))) {
    return { exercise, score: -1000, factors: ["explosive work does not serve a low-stress mission"] };
  }
  let score = 0;

  if (graphPatternMatches(graph, requirement.pattern)) {
    score += 40;
    factors.push("pattern match");
  } else {
    score -= 20;
    factors.push("pattern mismatch");
  }

  if (graphMatchesIntent(graph, requirement.intent)) {
    score += 25;
    factors.push("intent match");
  } else if (graphMatchesIntent(graph, context.missionIntent)) {
    score += 12;
    factors.push("mission intent");
  }

  if (options?.category && graph.prescriptionCategory === options.category) {
    score += 15;
    factors.push("category fit");
  } else if (
    options?.category &&
    graph.prescriptionCategory !== options.category
  ) {
    score -= 10;
  }

  if (hasEquipment(graph, context.athlete.equipmentAccess)) {
    score += 20;
    factors.push("equipment available");
  } else {
    return { exercise, score: -1000, factors: ["equipment unavailable"] };
  }

  if (contraindicationConflict(graph, context.excludeContraindications)) {
    return { exercise, score: -1000, factors: ["contraindicated"] };
  }

  if (!jointStressOk(graph, context.maxJointStress) || !graphMeetsRequirementStress(graph, requirement.maxJointStress)) {
    return { exercise, score: -1000, factors: ["joint stress too high"] };
  } else {
    score += 8;
    factors.push("joint stress acceptable");
  }

  const difficultyCeiling =
    context.maxDifficulty ??
    TRAINING_AGE_DIFFICULTY_CEILING[context.athlete.trainingAge];

  if (graph.difficulty <= difficultyCeiling) {
    score += 10;
    factors.push("appropriate difficulty");
  } else {
    return { exercise, score: -1000, factors: ["difficulty too high"] };
  }

  if (requirement.maxProgressionLevel !== undefined) {
    if (graph.difficulty > requirement.maxProgressionLevel) {
      return { exercise, score: -1000, factors: ["above progression cap"] };
    }
    score += 6;
  }

  if (requirement.maxSkillDemand !== undefined && graph.skillRequirement > requirement.maxSkillDemand) {
    return { exercise, score: -1000, factors: ["above skill demand cap"] };
  }
  if (context.readiness.status === "red") {
    if (graph.fatigueCost > 45) {
      score -= 25;
      factors.push("fatigue too high for red readiness");
    }
    score -= graph.recoveryCost * 0.35;
    if (graph.recoveryCost <= 20) factors.push("low recovery cost");
  } else if (context.readiness.status === "amber") {
    if (graph.fatigueCost > 60) score -= 12;
    score -= graph.recoveryCost * 0.2;
  } else {
    if (graph.fatigueCost <= 50) score += 5;
  }

  if (context.athlete.trainingAge === "beginner") {
    score += (6 - graph.difficulty) * 4;
    if (graph.difficulty <= 2) factors.push("beginner-appropriate");
  }

  if (
    context.athlete.trainingAge === "advanced" &&
    context.readiness.status === "green" &&
    TRANSFER_QUALITIES.includes(graph.primaryAthleticQuality)
  ) {
    score += 12;
    score += graph.transferScore * 0.05;
    factors.push("high athletic transfer");
  }

  if (graphMatchesBlueprint(graph, context.blueprintId)) {
    score += 4;
    factors.push("blueprint compatible");
  }

  if (requirement.freshRequired && graph.prescriptionCategory === "power") {
    score += 8;
    factors.push("fresh power slot");
  }

  if (options?.requirementRankScore) {
    score += Math.min(30, options.requirementRankScore * 0.08);
  }

  const primaryGoal = context.athlete.goals[0];
  if (primaryGoal === "athletic_performance") {
    if (
      ["sprint", "change_direction", "decelerate", "jump", "land"].includes(
        exercise.movementPattern
      )
    ) {
      score += 22;
      factors.push("athletic performance goal");
    }
  } else if (primaryGoal === "lose_fat") {
    if (
      exercise.primaryGoal === "conditioning" ||
      exercise.movementPattern === "locomotion"
    ) {
      score += 15;
      factors.push("fat loss goal");
    }
  } else if (primaryGoal === "build_muscle") {
    if (
      exercise.primaryGoal === "strength" ||
      exercise.category === "accessory"
    ) {
      score += 12;
      factors.push("hypertrophy goal");
    }
  } else if (primaryGoal === "mobility") {
    if (exercise.primaryGoal === "mobility") {
      score += 18;
      factors.push("mobility goal");
    }
  } else if (primaryGoal === "conditioning") {
    if (
      exercise.primaryGoal === "conditioning" ||
      exercise.movementPattern === "locomotion"
    ) {
      score += 18;
      factors.push("conditioning goal");
    }
  }

  if (context.deprioritizeExerciseIds?.has(exercise.id)) {
    score -= 500;
    factors.push("already used this week");
  }

  if (graph.coachingTier === "gold") {
    score += 35;
    factors.push("gold standard");
  } else if (graph.coachingTier === "extended") {
    score -= 40;
    factors.push("extended library");
  }

  if (context.learningProfile) {
    const bias = recommendExerciseBias({
      profile: context.learningProfile,
      exerciseId: exercise.id,
      pattern: exercise.movementPattern,
      category: exercise.category,
      equipment: exercise.equipment,
      state: context.state,
    });
    if (bias !== 0) {
      score += bias;
      factors.push(bias > 0 ? "learning preference" : "learned avoidance");
    }
  }

  const newerThanCandidate = (sourceId: string) => {
    const sourceDate = context.exercisePerformance?.[sourceId]?.lastCompletedAt;
    const candidateDate = context.exercisePerformance?.[exercise.id]?.lastCompletedAt;
    return !!sourceDate && Number.isFinite(Date.parse(sourceDate)) && (!candidateDate || !Number.isFinite(Date.parse(candidateDate)) || Date.parse(sourceDate) > Date.parse(candidateDate));
  };
  // RULE: PR-015 — established progression options only, after three successful exposures.
  if (!context.preventProgression && context.readiness.status === "green" && !context.readiness.deloadRequired && !context.state.deloadRequested && !Object.values(context.state.pain).some(p => p.hasPain && p.severity > 0) && !(context.state.soreness > 7 && ["jump", "land"].includes(exercise.movementPattern))) {
    const source = Object.values(EXERCISES).find(previous =>
      (context.exercisePerformance?.[previous.id]?.consecutiveUnderTarget ?? 0) >= 3 &&
      !context.exercisePerformance?.[previous.id]?.lastFormBreakdown && !context.exercisePerformance?.[previous.id]?.lastWorkIncomplete &&
      newerThanCandidate(previous.id) &&
      previous.progressionOptions?.includes(exercise.id) &&
      previous.category === exercise.category &&
      previous.movementPattern === exercise.movementPattern &&
      graphMatchesIntent(graph, requirement.intent) &&
      graphFor(previous).difficulty + 1 === graph.difficulty &&
      previous.equipment.some(item => exercise.equipment.includes(item)));
    if (source) {
      score += 35;
      factors.push("earned exercise progression");
    }
  }
  return { exercise, score, factors };
}

function filterCandidates(
  requirement: MovementRequirement,
  context: ExerciseSelectionContext,
  options?: {
    category?: ExerciseCategory;
    relaxIntent?: boolean;
  }
): Exercise[] {
  const difficultyCeiling =
    context.maxDifficulty ?? TRAINING_AGE_DIFFICULTY_CEILING[context.athlete.trainingAge];
  const contraindications = context.excludeContraindications;
  const maxJointStress = context.maxJointStress;

  return Object.values(EXERCISES).filter((exercise) => {
    const graph = graphFor(exercise);

    if (!graphPatternMatches(graph, requirement.pattern)) {
      return false;
    }

    if (options?.category && graph.prescriptionCategory !== options.category) {
      return false;
    }

    if (
      !options?.relaxIntent &&
      requirement.intent &&
      !graphMatchesIntent(graph, requirement.intent) &&
      !graphMatchesIntent(graph, context.missionIntent)
    ) {
      return false;
    }

    if (graph.difficulty > difficultyCeiling) return false;
    if (!hasEquipment(graph, context.athlete.equipmentAccess)) return false;
    if (contraindicationConflict(graph, contraindications)) return false;
    if (!jointStressOk(graph, maxJointStress)) return false;
    if (context.excludeExerciseIds?.has(exercise.id)) return false;

    return true;
  });
}

export function rankExerciseCandidates(
  requirement: MovementRequirement,
  context: ExerciseSelectionContext,
  options?: {
    category?: ExerciseCategory;
    requirementRankScore?: number;
    candidates?: Exercise[];
  }
): RankedExerciseCandidate[] {
  const pool =
    options?.candidates ??
    filterCandidates(requirement, context, {
      category: options?.category,
    });

  const ranked = pool
    .filter(exercise => graphPatternMatches(graphFor(exercise), requirement.pattern) && !context.excludeExerciseIds?.has(exercise.id))
    .map((exercise) =>
      scoreExercise(exercise, requirement, context, {
        category: options?.category,
        requirementRankScore: options?.requirementRankScore,
      })
    )
    .filter((entry) => entry.score > -500)
    .sort((a, b) => b.score - a.score);

  // RULE: RG-006, RG-007 — use the most recent exposure in this movement
  // family, not a stale failure on an earlier exercise. Only select from
  // candidates that already passed the current safety and equipment filters.
  const recent = Object.values(EXERCISES)
    .filter(exercise => graphPatternMatches(graphFor(exercise), requirement.pattern) &&
      (!options?.category || graphFor(exercise).prescriptionCategory === options.category) &&
      graphMatchesIntent(graphFor(exercise), requirement.intent))
    .map(exercise => ({ exercise, record: context.exercisePerformance?.[exercise.id] }))
    .filter(entry => entry.record && Number.isFinite(Date.parse(entry.record.lastCompletedAt)))
    .sort((a, b) => Date.parse(b.record!.lastCompletedAt) - Date.parse(a.record!.lastCompletedAt))[0];
  if (!recent?.record) return ranked;
  const movementIssues = recent.record.lastMovementIssues ?? [];
  const qualityRegression = movementIssues.length > 0;
  if (!qualityRegression && (recent.record.lastWorkIncomplete || (recent.record.consecutiveOverTarget ?? 0) < 2)) return ranked;
  const source = recent.exercise;
  const graph = graphFor(source);
  const eligible = ranked.filter(entry => entry.exercise.id !== source.id &&
    entry.exercise.movementPattern === source.movementPattern &&
    entry.exercise.category === source.category &&
    graphMatchesIntent(graphFor(entry.exercise), requirement.intent) &&
    noAdditionalJointStress(entry.exercise, source));
  const links = [...new Set([...source.regressionOptions, ...graph.regressionOptions])];
  const linked = links.map(id => eligible.find(entry => entry.exercise.id === id &&
    graphFor(entry.exercise).difficulty <= graph.difficulty)).find(Boolean);
  const easier = linked ?? eligible.find(entry => graphFor(entry.exercise).difficulty === graph.difficulty - 1);
  if (!easier) {
    // Keep the original tool available for a controlled repeat where appropriate,
    // but never recommend a harder variation after an explicit quality failure.
    return qualityRegression ? ranked.filter(entry => graphFor(entry.exercise).difficulty <= graph.difficulty && noAdditionalJointStress(entry.exercise, source) &&
      (!movementIssues.includes("pain_free") || entry.exercise.id !== source.id)) : ranked;
  }
  const selected = { ...easier, factors: [qualityRegression ? "regression after observed movement-quality issue" : "regression after repeated excessive effort", ...easier.factors] };
  return [selected, ...ranked.filter(entry => entry.exercise.id !== selected.exercise.id)];
}

export function explainExerciseSelection(
  result: ExerciseSelectionResult
): string[] {
  const lines = [...result.reasons];
  if (result.exercise && result.topCandidates[0]) {
    lines.push(
      `Top candidate: ${result.exercise.name} (score ${Math.round(result.topCandidates[0].score)}).`
    );
    lines.push(`Factors: ${result.topCandidates[0].factors.join(", ")}.`);
  }
  if (result.relaxed.length > 0) {
    lines.push(`Relaxed constraints: ${result.relaxed.join(", ")}.`);
  }
  return lines;
}

export function selectExerciseForRequirement(
  requirement: MovementRequirement,
  context: ExerciseSelectionContext,
  options?: {
    category?: ExerciseCategory;
    requirementRankScore?: number;
  }
): ExerciseSelectionResult {
  const relaxed: string[] = [];
  const reasons: string[] = [
    `Movement requirement: ${requirement.pattern} (${requirement.intent}) — ${requirement.rationale}`,
  ];

  const attempts: Array<{
    label?: string;
    relax: Parameters<typeof filterCandidates>[2];
  }> = [
    { relax: { category: options?.category } },
    { label: "intent", relax: { category: options?.category, relaxIntent: true } },
  ];

  for (const attempt of attempts) {
    const candidates = filterCandidates(requirement, context, attempt.relax);
    const ranked = rankExerciseCandidates(requirement, context, {
      category: attempt.relax?.category ? options?.category : undefined,
      requirementRankScore: options?.requirementRankScore,
      candidates,
    });

    if (ranked.length > 0) {
      if (attempt.label) relaxed.push(attempt.label);
      const winner = ranked[0];
      reasons.push(
        `Selected ${winner.exercise.name} for ${requirement.pattern} — ${winner.factors.slice(0, 4).join(", ")}.`
      );
      return {
        exercise: winner.exercise,
        requirement,
        reasons,
        relaxed,
        candidateCount: ranked.length,
        topCandidates: ranked.slice(0, 5),
      };
    }
  }

  reasons.push(`No exercise found for ${requirement.pattern} requirement.`);
  return {
    exercise: undefined,
    requirement,
    reasons,
    relaxed,
    candidateCount: 0,
    topCandidates: [],
  };
}

function pickRequirementForComponent(
  component: SessionComponent,
  missionIntent: TrainingIntent,
  requirements: MovementPriorityRank[],
  usedRequirementIds: Set<string>
): MovementPriorityRank | MovementRequirement {
  const pattern = component.movementPattern;
  const intent = component.searchIntent ?? missionIntent;

  const match = requirements.find(
    (req) =>
      !usedRequirementIds.has(req.id) &&
      (!pattern || patternMatches(req.pattern, pattern)) &&
      (req.intent === intent || req.intent === missionIntent)
  );

  if (match) return match;

  const patternMatch = requirements.find(
    (req) =>
      !usedRequirementIds.has(req.id) &&
      (!pattern || patternMatches(req.pattern, pattern))
  );

  if (patternMatch) return patternMatch;

  return requirementFromComponent(component, missionIntent);
}

export function selectExercisesForBlueprint(
  input: BlueprintExerciseSelectionInput
): BlueprintExerciseSelectionOutput {
  const usedExerciseIds = new Set(input.excludeExerciseIds ?? []);
  const usedRequirementIds = new Set<string>();
  const slots: PrescriptionSlot[] = [];
  const reasons: string[] = [];
  const skippedSlots: string[] = [];

  for (const component of input.sessionComponents) {
    const context = buildSelectionContext(input, usedExerciseIds);

    const requirement = pickRequirementForComponent(
      component,
      input.missionIntent,
      input.movementRequirements,
      usedRequirementIds
    );

    usedRequirementIds.add(requirement.id);

    const rankScore = "score" in requirement ? requirement.score : undefined;

    const selection = selectExerciseForRequirement(requirement, context, {
      category: component.category,
      requirementRankScore: rankScore,
    });

    reasons.push(...explainExerciseSelection(selection));

    if (!selection.exercise) {
      if (!component.optional && !component.filler) {
        skippedSlots.push(component.kind);
        reasons.push(`${component.kind} slot skipped — no matching exercise.`);
      }
      continue;
    }

    if (usedExerciseIds.has(selection.exercise.id)) {
      if (!component.optional && !component.filler) {
        skippedSlots.push(component.kind);
        reasons.push(
          `${component.kind}: ${selection.exercise.name} already in session — slot skipped.`
        );
      }
      continue;
    }

    usedExerciseIds.add(selection.exercise.id);

    slots.push({
      exercise: selection.exercise,
      requirement: { ...requirement, componentKind: component.kind,
        priority: component.filler || component.optional ? "optional" : requirement.priority },
      selectionReason: selection.reasons.join(" "),
    });
  }

  return { slots, reasons, skippedSlots };
}
