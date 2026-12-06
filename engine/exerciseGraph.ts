import type { CoachingTier } from "../types/masterExercise";
import type { Exercise, JointStress } from "../types/exercise";
import type { TrainingIntent } from "../types/intent";
import type { BlueprintId, AthleticQuality, MovementPattern } from "../types/movement";
import { canonicalPattern } from "../types/movement";
import type { MovementRequirement } from "../types/movement";
import type { Contraindication, Equipment } from "../types/exercise";
import type {
  ExerciseGraphNode,
  ExerciseGraphOverride,
  ExerciseGraphRegistry,
  JointStressMap,
  MovementRequirementFit,
  PrescriptionGraphProfile,
  ResolvedExercise,
} from "../types/exerciseGraph";
import { EXERCISE_GRAPH_SCHEMA_VERSION } from "../types/exerciseGraph";
import { EXERCISES } from "../data/exerciseLibrary";
import { EXERCISE_GRAPH_OVERRIDES } from "../data/exerciseGraph/overrides";
import type { ExerciseSearchCriteria } from "./exerciseSearch";

const GOAL_TO_QUALITY: Record<
  Exercise["primaryGoal"],
  AthleticQuality
> = {
  strength: "strength",
  power: "power",
  hypertrophy: "strength",
  conditioning: "endurance",
  mobility: "mobility",
  skill: "skill",
  tendon_capacity: "robustness",
};

const CATEGORY_TIME_MINUTES: Record<Exercise["category"], number> = {
  warmup: 6,
  skill: 12,
  power: 10,
  strength: 15,
  accessory: 9,
  conditioning: 14,
  mobility: 7,
};

const DEFAULT_BLUEPRINT_COMPAT: BlueprintId[] = [
  "athletic-foundation",
  "strength",
  "hypertrophy",
  "hybrid",
  "performance",
  "running",
  "hyrox",
  "fat-loss",
  "longevity",
  "return-to-sport",
];

const PATTERN_SECONDARY_QUALITIES: Partial<
  Record<MovementPattern, AthleticQuality[]>
> = {
  squat: ["stability"],
  hinge: ["robustness"],
  lunge: ["balance"],
  step: ["balance"],
  push: ["stability"],
  pull: ["robustness"],
  jump: ["elasticity", "power"],
  sprint: ["speed", "acceleration"],
  locomotion: ["endurance", "work_capacity"],
  mobility: ["mobility"],
  carry: ["work_capacity"],
};

const TRANSFER_BY_GOAL: Partial<Record<Exercise["primaryGoal"], number>> = {
  strength: 75,
  power: 80,
  skill: 70,
  mobility: 40,
  conditioning: 55,
  hypertrophy: 60,
  tendon_capacity: 45,
};

let registryCache: ExerciseGraphRegistry | null = null;
let overrideStore: Record<string, ExerciseGraphOverride> = {};

export function registerExerciseGraphOverrides(
  overrides: Record<string, ExerciseGraphOverride>
): void {
  overrideStore = { ...overrideStore, ...overrides };
  registryCache = null;
}

function secondaryQualitiesFor(
  exercise: Exercise
): AthleticQuality[] {
  const fromPattern =
    PATTERN_SECONDARY_QUALITIES[canonicalPattern(exercise.movementPattern)] ??
    [];
  const qualities = new Set<AthleticQuality>(fromPattern);

  if (exercise.category === "conditioning") qualities.add("work_capacity");
  if (exercise.category === "power") qualities.add("elasticity");
  if (exercise.primaryGoal === "hypertrophy") qualities.add("strength");

  return [...qualities].filter(
    (q) => q !== GOAL_TO_QUALITY[exercise.primaryGoal]
  ).slice(0, 4);
}

function transferScoreFor(exercise: Exercise): number {
  if (exercise.transferScore !== undefined) return exercise.transferScore;
  const base = TRANSFER_BY_GOAL[exercise.primaryGoal] ?? 50;
  const difficultyPenalty = Math.max(0, exercise.difficulty - 3) * 3;
  const fatiguePenalty = exercise.fatigueScore > 80 ? 5 : 0;
  return Math.min(100, Math.max(0, base - difficultyPenalty - fatiguePenalty));
}

export function resolveExerciseGraph(
  exercise: Exercise,
  override?: ExerciseGraphOverride
): ExerciseGraphNode {
  const base: ExerciseGraphNode = {
    id: exercise.id,
    name: exercise.name,
    version: EXERCISE_GRAPH_SCHEMA_VERSION,
    source: "legacy",

    movementPattern: canonicalPattern(exercise.movementPattern),
    movementIntent: [...exercise.intents],
    primaryAthleticQuality: GOAL_TO_QUALITY[exercise.primaryGoal],
    secondaryAthleticQualities: secondaryQualitiesFor(exercise),

    primaryMuscles: [...exercise.primaryMuscles],
    secondaryMuscles: [...exercise.secondaryMuscles],

    jointStress: { ...exercise.jointStress },
    movementComplexity: exercise.difficulty,
    skillRequirement: Math.min(5, Math.max(1, exercise.difficulty)),

    equipment: [...exercise.equipment],
    fatigueCost: exercise.fatigueScore,
    recoveryCost: exercise.recoveryScore,
    timeRequirementMinutes: CATEGORY_TIME_MINUTES[exercise.category],
    difficulty: exercise.difficulty,

    prescriptionCategory: exercise.category,
    blueprintCompatibility: [...DEFAULT_BLUEPRINT_COMPAT],
    missionCompatibility: [...exercise.intents],

    progressionOptions: [...exercise.progressionOptions],
    regressionOptions: [...exercise.regressionOptions],
    alternatives: [...exercise.alternatives],

    contraindications: [...exercise.contraindications],
    painModifiers: [],

    transferScore: transferScoreFor(exercise),
    coachingTier: exercise.coachingTier,
    mobilityRequirements: [],

    coachingCues: [...exercise.coachingCues],
    commonErrors: [],
  };

  if (!override) return base;

  return {
    ...base,
    ...override,
    source: override.source ?? "graph",
    movementIntent: override.movementIntent ?? base.movementIntent,
    secondaryAthleticQualities:
      override.secondaryAthleticQualities ?? base.secondaryAthleticQualities,
    equipment: override.equipment ?? base.equipment,
    blueprintCompatibility:
      override.blueprintCompatibility ?? base.blueprintCompatibility,
    missionCompatibility:
      override.missionCompatibility ?? base.missionCompatibility,
    progressionOptions:
      override.progressionOptions ?? base.progressionOptions,
    regressionOptions: override.regressionOptions ?? base.regressionOptions,
    alternatives: override.alternatives ?? base.alternatives,
    contraindications: override.contraindications ?? base.contraindications,
    painModifiers: override.painModifiers ?? base.painModifiers,
    coachingCues: override.coachingCues ?? base.coachingCues,
    commonErrors: override.commonErrors ?? base.commonErrors,
    mobilityRequirements:
      override.mobilityRequirements ?? base.mobilityRequirements,
    primaryMuscles: override.primaryMuscles ?? base.primaryMuscles,
    secondaryMuscles: override.secondaryMuscles ?? base.secondaryMuscles,
    jointStress: { ...base.jointStress, ...override.jointStress },
    coachingTier: override.coachingTier ?? base.coachingTier,
    transferScore: override.transferScore ?? base.transferScore,
  };
}

export function buildExerciseGraphRegistry(
  exercises: Record<string, Exercise> = EXERCISES,
  overrides: Record<string, ExerciseGraphOverride> = overrideStore
): ExerciseGraphRegistry {
  const registry: ExerciseGraphRegistry = {};

  for (const exercise of Object.values(exercises)) {
    registry[exercise.id] = resolveExerciseGraph(
      exercise,
      overrides[exercise.id]
    );
  }

  return registry;
}

export function getExerciseGraphRegistry(): ExerciseGraphRegistry {
  if (!registryCache) {
    registryCache = buildExerciseGraphRegistry();
  }
  return registryCache;
}

export function getExerciseGraph(exerciseId: string): ExerciseGraphNode | undefined {
  return getExerciseGraphRegistry()[exerciseId];
}

export function resolveExercise(exercise: Exercise): ResolvedExercise {
  const override = overrideStore[exercise.id];
  return {
    exercise,
    graph: resolveExerciseGraph(exercise, override),
  };
}

function stressValue(stress?: JointStress): number {
  if (stress === "low") return 1;
  if (stress === "moderate") return 2;
  if (stress === "high") return 3;
  return 0;
}

export function graphJointStressOk(
  graph: ExerciseGraphNode,
  maxJointStress?: ExerciseSearchCriteria["maxJointStress"]
): boolean {
  if (!maxJointStress) return true;

  for (const joint of Object.keys(maxJointStress) as Array<
    keyof NonNullable<ExerciseSearchCriteria["maxJointStress"]>
  >) {
    const maxAllowed = maxJointStress[joint];
    const exerciseStress = graph.jointStress[joint as keyof JointStressMap];
    if (
      maxAllowed &&
      stressValue(exerciseStress) > stressValue(maxAllowed)
    ) {
      return false;
    }
  }
  return true;
}

/** M070: the movement-level ceiling is independent of per-joint check-in limits. */
export function graphMeetsRequirementStress(graph: ExerciseGraphNode, ceiling?: JointStress): boolean {
  return ceiling === undefined || Object.values(graph.jointStress).every(stress => stressValue(stress) <= stressValue(ceiling));
}

export function graphHasContraindication(
  graph: ExerciseGraphNode,
  excluded?: Contraindication[]
): boolean {
  if (!excluded?.length) return false;
  return graph.contraindications.some((area) => excluded.includes(area));
}

export function graphHasEquipment(
  graph: ExerciseGraphNode,
  available: Equipment[]
): boolean {
  return graph.equipment.some((item) => available.includes(item));
}

export function graphPatternMatches(
  graph: ExerciseGraphNode,
  pattern: MovementPattern
): boolean {
  const nodePattern = graph.movementPattern;
  if (nodePattern === pattern) return true;
  return canonicalPattern(nodePattern) === canonicalPattern(pattern);
}

export function graphMatchesBlueprint(
  graph: ExerciseGraphNode,
  blueprintId: BlueprintId
): boolean {
  return graph.blueprintCompatibility.includes(blueprintId);
}

export function graphMatchesIntent(
  graph: ExerciseGraphNode,
  intent: TrainingIntent
): boolean {
  return (
    graph.movementIntent.includes(intent) ||
    graph.missionCompatibility.includes(intent)
  );
}

export function getPrescriptionGraphProfile(
  graph: ExerciseGraphNode
): PrescriptionGraphProfile {
  const category = graph.prescriptionCategory;
  return {
    category,
    primaryQuality: graph.primaryAthleticQuality,
    fatigueCost: graph.fatigueCost,
    recoveryCost: graph.recoveryCost,
    isPowerSlot: category === "power",
    isMobilitySlot: category === "mobility" || category === "warmup",
    isConditioningSlot: category === "conditioning",
    isBodyweight:
      graph.equipment.length === 1 && graph.equipment[0] === "bodyweight",
    loadBearing: graph.primaryAthleticQuality === "strength" && graph.fatigueCost >= 50,
  };
}

export function exerciseFulfillsMovementRequirement(
  graph: ExerciseGraphNode,
  requirement: MovementRequirement,
  options?: {
    blueprintId?: BlueprintId;
    excludeContraindications?: Contraindication[];
    maxJointStress?: ExerciseSearchCriteria["maxJointStress"];
  }
): MovementRequirementFit {
  const reasons: string[] = [];
  let score = 0;

  if (!graphPatternMatches(graph, requirement.pattern)) {
    return { fits: false, score: 0, reasons: ["pattern mismatch"] };
  }
  if (requirement.maxProgressionLevel !== undefined && graph.difficulty > requirement.maxProgressionLevel) {
    return { fits: false, score: -1000, reasons: ["above progression cap"] };
  }
  if (requirement.maxSkillDemand !== undefined && graph.skillRequirement > requirement.maxSkillDemand) {
    return { fits: false, score: -1000, reasons: ["above skill demand cap"] };
  }
  score += 40;
  reasons.push("pattern match");

  if (graphMatchesIntent(graph, requirement.intent)) {
    score += 25;
    reasons.push("intent match");
  }

  for (const quality of requirement.qualities) {
    if (
      graph.primaryAthleticQuality === quality ||
      graph.secondaryAthleticQualities.includes(quality)
    ) {
      score += 8;
      reasons.push(`quality: ${quality}`);
    }
  }

  if (options?.blueprintId && graphMatchesBlueprint(graph, options.blueprintId)) {
    score += 5;
    reasons.push("blueprint compatible");
  }

  if (graphHasContraindication(graph, options?.excludeContraindications)) {
    return { fits: false, score: -1000, reasons: ["contraindicated"] };
  }

  if (!graphJointStressOk(graph, options?.maxJointStress) || !graphMeetsRequirementStress(graph, requirement.maxJointStress)) {
    return { fits: false, score: -1000, reasons: ["joint stress too high"] };
  }
  score += 8;
  reasons.push("joint stress acceptable");

  if (requirement.freshRequired && graph.prescriptionCategory === "power") {
    score += 8;
    reasons.push("fresh power candidate");
  }

  return { fits: score > 0, score, reasons };
}

export function rankGraphNodesForRequirement(
  graphs: ExerciseGraphNode[],
  requirement: MovementRequirement,
  options?: {
    blueprintId?: BlueprintId;
    excludeContraindications?: Contraindication[];
    maxJointStress?: ExerciseSearchCriteria["maxJointStress"];
  }
): Array<{ graph: ExerciseGraphNode; fit: MovementRequirementFit }> {
  return graphs
    .map((graph) => ({
      graph,
      fit: exerciseFulfillsMovementRequirement(graph, requirement, options),
    }))
    .filter((entry) => entry.fit.fits)
    .sort((a, b) => b.fit.score - a.fit.score);
}

/** Invalidate cache after overrides change (testing / hot reload) */
export function resetExerciseGraphCache(): void {
  registryCache = null;
}

registerExerciseGraphOverrides(EXERCISE_GRAPH_OVERRIDES);
