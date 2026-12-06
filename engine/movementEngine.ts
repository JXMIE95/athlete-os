import type { Athlete, Goal, TrainingAge } from "../types/athlete";
import type { TrainingIntent } from "../types/intent";
import type { AthleteState, PainArea } from "../types/state";
import type { Exercise, Contraindication } from "../types/exercise";
import type { MovementRequirementFit } from "../types/exerciseGraph";
import {
  resolveExercise,
  exerciseFulfillsMovementRequirement,
  rankGraphNodesForRequirement,
} from "./exerciseGraph";
import type { ExerciseSearchCriteria } from "./exerciseSearch";
import type {
  AthleticQuality,
  BlueprintId,
  MovementAssessment,
  MovementEngineContext,
  MovementGateResult,
  MovementPattern,
  MovementPriorityRank,
  MovementQualityDimension,
  MovementRequirement,
  ProgressionLevel,
} from "../types/movement";
import { canonicalPattern } from "../types/movement";
import { calculateReadiness } from "./readiness";
import { selectBlueprint, buildBlueprintDecisionInput } from "./blueprintEngine";

const PAIN_AREA_TO_CONTRA: Partial<Record<PainArea, Contraindication>> = {
  shoulder: "shoulder",
  hip: "hip",
  lowerBack: "lower_back",
  knee: "knee",
  ankle: "ankle",
};

const TRAINING_AGE_CAP: Record<TrainingAge, ProgressionLevel> = {
  beginner: 2,
  intermediate: 4,
  advanced: 5,
};

const READINESS_PROGRESSION_CAP: Record<
  "green" | "amber" | "red",
  ProgressionLevel
> = {
  green: 5,
  amber: 3,
  red: 2,
};

const QUALITY_GATE_THRESHOLDS: Record<MovementQualityDimension, number> = {
  range_of_motion: 6,
  control: 7,
  tempo: 6,
  position: 7,
  balance: 6,
  coordination: 6,
  stability: 7,
  rhythm: 6,
  intent: 6,
  pain_free: 8,
  repeatability: 7,
};

const MISSION_PATTERN_WEIGHTS: Partial<
  Record<TrainingIntent, Partial<Record<MovementPattern, number>>>
> = {
  develop_lower_force: {
    squat: 1.5,
    hinge: 1.3,
    lunge: 1.2,
    jump: 0.8,
    locomotion: 0.9,
    mobility: 1.0,
  },
  develop_upper_force: {
    push: 1.5,
    pull: 1.5,
    carry: 1.0,
    rotate: 0.9,
    brace: 1.0,
    mobility: 1.0,
  },
  develop_power: {
    jump: 1.6,
    throw: 1.4,
    sprint: 1.2,
    hinge: 1.1,
    squat: 1.0,
    land: 1.3,
  },
  develop_capacity: {
    locomotion: 1.4,
    carry: 1.2,
    squat: 1.0,
    hinge: 1.0,
    push: 1.0,
    pull: 1.0,
  },
  improve_mobility: {
    mobility: 1.8,
    locomotion: 1.2,
    squat: 1.0,
    hinge: 1.0,
    breathe: 1.1,
  },
  improve_skill: {
    sprint: 1.5,
    jump: 1.3,
    crawl: 1.2,
    change_direction: 1.2,
    locomotion: 1.1,
  },
  build_muscle: {
    squat: 1.3,
    hinge: 1.3,
    push: 1.3,
    pull: 1.3,
    lunge: 1.1,
  },
  restore_recovery: {
    mobility: 1.6,
    breathe: 1.4,
    locomotion: 1.2,
    brace: 0.9,
  },
};

const GOAL_PATTERN_WEIGHTS: Partial<
  Record<Goal, Partial<Record<MovementPattern, number>>>
> = {
  athletic_performance: {
    sprint: 1.7,
    change_direction: 1.6,
    decelerate: 1.5,
    jump: 1.4,
    land: 1.4,
    throw: 1.2,
    locomotion: 1.1,
  },
  lose_fat: {
    locomotion: 1.5,
    carry: 1.3,
    squat: 0.95,
    hinge: 0.95,
  },
  build_muscle: {
    squat: 1.25,
    hinge: 1.25,
    push: 1.25,
    pull: 1.25,
    lunge: 1.15,
  },
  mobility: {
    mobility: 1.6,
    breathe: 1.3,
    locomotion: 1.2,
  },
  conditioning: {
    locomotion: 1.6,
    carry: 1.3,
    sprint: 1.2,
  },
};

const BLUEPRINT_BASE_REQUIREMENTS: Record<BlueprintId, MovementRequirement[]> = {
  "athletic-foundation": [
    req("af-squat", "squat", ["mobility", "stability", "strength"], "improve_mobility", "required", 1, 2, "Own squat positions before load."),
    req("af-hinge", "hinge", ["mobility", "stability"], "improve_mobility", "required", 1, 2, "Hinge pattern competency."),
    req("af-locomotion", "locomotion", ["coordination", "mobility"], "improve_mobility", "required", 1, 2, "Progressive prep is training."),
    req("af-crawl", "crawl", ["coordination", "stability"], "improve_skill", "preferred", 1, 2, "Contralateral coordination."),
    req("af-jump", "jump", ["elasticity", "power"], "develop_power", "optional", 1, 2, "Submax elastic exposure.", true),
  ],
  strength: [
    req("st-squat", "squat", ["strength", "stability"], "develop_lower_force", "required", 2, 4, "Primary lower force."),
    req("st-hinge", "hinge", ["strength", "robustness"], "develop_lower_force", "required", 2, 4, "Posterior chain priority."),
    req("st-lunge", "lunge", ["strength", "balance"], "develop_lower_force", "required", 2, 4, "Unilateral lower strength."),
    req("st-push", "push", ["strength"], "develop_upper_force", "required", 2, 4, "Upper push force."),
    req("st-pull", "pull", ["strength", "robustness"], "develop_upper_force", "required", 2, 4, "Upper pull force."),
    req("st-carry", "carry", ["strength", "work_capacity"], "develop_lower_force", "preferred", 2, 3, "Loaded locomotion."),
    req("st-mobility", "mobility", ["mobility"], "improve_mobility", "required", 1, 3, "Loaded mobility primer."),
  ],
  hypertrophy: [
    req("hy-squat", "squat", ["strength"], "build_muscle", "required", 2, 4, "Hypertrophy-supporting squat."),
    req("hy-hinge", "hinge", ["strength"], "build_muscle", "required", 2, 4, "Posterior chain volume."),
    req("hy-push", "push", ["strength"], "build_muscle", "required", 2, 4, "Push hypertrophy support."),
    req("hy-pull", "pull", ["strength"], "build_muscle", "required", 2, 4, "Pull hypertrophy support."),
    req("hy-lunge", "lunge", ["strength", "balance"], "build_muscle", "preferred", 2, 3, "Unilateral hypertrophy."),
    req("hy-rotate", "rotate", ["stability"], "build_muscle", "optional", 1, 3, "Trunk balance."),
  ],
  hybrid: [
    req("hb-squat", "squat", ["strength", "work_capacity"], "develop_lower_force", "required", 2, 4, "Force foundation."),
    req("hb-hinge", "hinge", ["strength"], "develop_lower_force", "required", 2, 4, "Hinge foundation."),
    req("hb-push", "push", ["strength"], "develop_upper_force", "required", 2, 4, "Push under varied fatigue."),
    req("hb-pull", "pull", ["strength"], "develop_upper_force", "required", 2, 4, "Pull under varied fatigue."),
    req("hb-carry", "carry", ["work_capacity", "strength"], "develop_capacity", "preferred", 2, 3, "GPP carry work."),
    req("hb-locomotion", "locomotion", ["endurance", "work_capacity"], "develop_capacity", "required", 2, 4, "Engine development."),
    req("hb-jump", "jump", ["power", "elasticity"], "develop_power", "optional", 2, 3, "Fresh power exposure.", true),
  ],
  performance: [
    req("pf-jump", "jump", ["power", "elasticity"], "develop_power", "required", 2, 5, "Elastic expression.", true),
    req("pf-sprint", "sprint", ["speed", "acceleration"], "improve_skill", "required", 2, 4, "Speed mechanics.", true),
    req("pf-throw", "throw", ["power"], "develop_power", "preferred", 2, 4, "Rotational power.", true),
    req("pf-squat", "squat", ["strength", "power"], "develop_lower_force", "required", 2, 4, "Force base."),
    req("pf-hinge", "hinge", ["strength", "power"], "develop_lower_force", "required", 2, 4, "Posterior chain power."),
    req("pf-cod", "change_direction", ["change_of_direction", "deceleration"], "improve_skill", "preferred", 2, 4, "Athletic COD."),
    req("pf-land", "land", ["deceleration", "robustness"], "develop_power", "preferred", 2, 4, "Landing mechanics."),
  ],
  running: [
    req("rn-locomotion", "locomotion", ["endurance", "skill"], "develop_capacity", "required", 2, 4, "Run economy and volume."),
    req("rn-sprint", "sprint", ["speed", "acceleration"], "improve_skill", "preferred", 2, 4, "Strides and speed.", true),
    req("rn-hinge", "hinge", ["strength", "robustness"], "develop_lower_force", "required", 2, 3, "Run-supporting posterior chain."),
    req("rn-lunge", "lunge", ["strength", "balance"], "develop_lower_force", "required", 2, 3, "Single-leg run support."),
    req("rn-mobility", "mobility", ["mobility"], "improve_mobility", "required", 1, 3, "Hip/ankle run mobility."),
  ],
  hyrox: [
    req("hx-locomotion", "locomotion", ["endurance", "work_capacity"], "develop_capacity", "required", 2, 4, "Run volume at race pace."),
    req("hx-carry", "carry", ["work_capacity", "strength"], "develop_capacity", "required", 2, 4, "Station carry capacity."),
    req("hx-squat", "squat", ["strength", "work_capacity"], "develop_lower_force", "required", 2, 4, "Station squat pattern."),
    req("hx-hinge", "hinge", ["strength"], "develop_lower_force", "required", 2, 4, "Station hinge pattern."),
    req("hx-push", "push", ["strength", "work_capacity"], "develop_upper_force", "required", 2, 4, "Station push."),
    req("hx-pull", "pull", ["strength", "work_capacity"], "develop_upper_force", "required", 2, 4, "Station pull."),
    req("hx-lunge", "lunge", ["strength", "endurance"], "develop_lower_force", "preferred", 2, 3, "Station lunge class."),
  ],
  "fat-loss": [
    req("fl-squat", "squat", ["strength"], "develop_lower_force", "required", 2, 3, "Strength MEV maintenance."),
    req("fl-hinge", "hinge", ["strength"], "develop_lower_force", "required", 2, 3, "Strength MEV maintenance."),
    req("fl-push", "push", ["strength"], "develop_upper_force", "required", 2, 3, "Strength MEV maintenance."),
    req("fl-pull", "pull", ["strength"], "develop_upper_force", "required", 2, 3, "Strength MEV maintenance."),
    req("fl-locomotion", "locomotion", ["endurance", "work_capacity"], "develop_capacity", "required", 2, 4, "Sustainable expenditure."),
    req("fl-carry", "carry", ["work_capacity"], "develop_capacity", "preferred", 2, 3, "Metabolic strength."),
  ],
  longevity: [
    req("lg-squat", "squat", ["strength", "mobility", "longevity"], "develop_lower_force", "required", 1, 3, "Submax lifelong squat."),
    req("lg-hinge", "hinge", ["strength", "longevity"], "develop_lower_force", "required", 1, 3, "Submax lifelong hinge."),
    req("lg-carry", "carry", ["strength", "work_capacity"], "develop_lower_force", "required", 1, 3, "Functional carry."),
    req("lg-locomotion", "locomotion", ["endurance", "longevity"], "develop_capacity", "required", 1, 3, "Zone 2 health."),
    req("lg-mobility", "mobility", ["mobility", "longevity"], "improve_mobility", "required", 1, 3, "Joint maintenance."),
    req("lg-crawl", "crawl", ["coordination", "longevity"], "improve_skill", "optional", 1, 2, "Coordination maintenance."),
  ],
  "return-to-sport": [
    req("rs-activation", "mobility", ["mobility", "robustness"], "restore_recovery", "required", 1, 2, "Pain activation and blood flow."),
    req("rs-breathe", "breathe", ["stability"], "restore_recovery", "preferred", 1, 2, "Downshift and control."),
    req("rs-locomotion", "locomotion", ["endurance"], "restore_recovery", "preferred", 1, 2, "Low-impact flush."),
    req("rs-pattern", "squat", ["mobility", "stability"], "restore_recovery", "optional", 1, 2, "Pain-free pattern regression."),
  ],
};

function req(
  id: string,
  pattern: MovementPattern,
  qualities: AthleticQuality[],
  intent: TrainingIntent,
  priority: MovementRequirement["priority"],
  minLevel: ProgressionLevel,
  maxLevel: ProgressionLevel,
  rationale: string,
  freshRequired = false
): MovementRequirement {
  return {
    id,
    pattern,
    qualities,
    intent,
    priority,
    minProgressionLevel: minLevel,
    maxProgressionLevel: maxLevel,
    freshRequired,
    rationale,
  };
}

function activePainContraindications(state: AthleteState): Contraindication[] {
  const areas: Contraindication[] = [];
  for (const [area, pain] of Object.entries(state.pain) as Array<
    [PainArea, AthleteState["pain"][PainArea]]
  >) {
    if (pain.hasPain && pain.severity >= 4) {
      const mapped = PAIN_AREA_TO_CONTRA[area];
      if (mapped) areas.push(mapped);
    }
  }
  return areas;
}

function maxPainSeverity(state: AthleteState): number {
  return Math.max(
    0,
    ...(Object.values(state.pain).map((p) =>
      p.hasPain ? p.severity : 0
    ) as number[])
  );
}

export function inferBlueprintId(athlete: Athlete, state?: AthleteState): BlueprintId {
  if (!state) {
    if (athlete.trainingAge === "beginner") return "athletic-foundation";
    return athlete.trainingAge === "advanced" ? "hybrid" : "strength";
  }
  return selectBlueprint(buildBlueprintDecisionInput(athlete, state)).blueprintId;
}

export function getMovementRequirementsForBlueprint(
  blueprintId: BlueprintId,
  context: Partial<MovementEngineContext> = {}
): MovementRequirement[] {
  const base = BLUEPRINT_BASE_REQUIREMENTS[blueprintId] ?? [];
  const readiness = context.readiness ?? "green";
  const progressionCap = READINESS_PROGRESSION_CAP[readiness];

  return base.map((requirement) => {
    const cappedMax = Math.min(
      requirement.maxProgressionLevel ?? 5,
      progressionCap
    ) as ProgressionLevel;

    let maxJointStress = requirement.maxJointStress;
    if (readiness === "red") {
      maxJointStress = "low";
    } else if (readiness === "amber" && !maxJointStress) {
      maxJointStress = "moderate";
    }

    if (context.painAreas?.length) {
      maxJointStress = "low";
    }

    if (readiness === "red" && requirement.freshRequired) {
      return {
        ...requirement,
        maxProgressionLevel: Math.min(cappedMax, 2) as ProgressionLevel,
        maxJointStress,
        priority: "optional",
        rationale: `${requirement.rationale} (deferred — low readiness)`,
      };
    }

    return {
      ...requirement,
      minProgressionLevel: Math.min(requirement.minProgressionLevel ?? 1, cappedMax) as ProgressionLevel,
      maxProgressionLevel: cappedMax,
      maxJointStress,
    };
  });
}

export function evaluateMovementQuality(
  assessment: MovementAssessment
): {
  passed: boolean;
  gates: MovementGateResult[];
  overallScore: number;
} {
  const gates: MovementGateResult[] = [];

  if (assessment.painSeverity > 3) {
    gates.push({
      gateId: "pain_threshold",
      passed: false,
      message: "Pain above 3/10 — regress while preserving intent.",
    });
  } else {
    gates.push({
      gateId: "pain_threshold",
      passed: true,
      message: "Pain within acceptable range.",
    });
  }

  const control = assessment.quality.control ?? 10;
  if (control < QUALITY_GATE_THRESHOLDS.control) {
    gates.push({
      gateId: "eccentric_control",
      passed: false,
      message: "Eccentric control insufficient — reduce load or tempo.",
    });
  } else {
    gates.push({
      gateId: "eccentric_control",
      passed: true,
      message: "Eccentric control acceptable.",
    });
  }

  const position = assessment.quality.position ?? 10;
  if (position < QUALITY_GATE_THRESHOLDS.position) {
    gates.push({
      gateId: "position_loss",
      passed: false,
      message: "Position lost — lower complexity or load.",
    });
  } else {
    gates.push({
      gateId: "position_loss",
      passed: true,
      message: "Position maintained.",
    });
  }

  const repeatability = assessment.quality.repeatability ?? 10;
  if (repeatability < QUALITY_GATE_THRESHOLDS.repeatability) {
    gates.push({
      gateId: "repeatability",
      passed: false,
      message: "Movement not repeatable — do not progress.",
    });
  } else {
    gates.push({
      gateId: "repeatability",
      passed: true,
      message: "Movement repeatable across reps.",
    });
  }

  // M024, M028, M029: explicitly observed quality failures cannot be
  // masked by an otherwise high average.
  for (const [dimension, gateId] of [
    ["pain_free", "pain_threshold"],
    ["range_of_motion", "joint_capacity"],
    ["stability", "skill_demand"],
  ] as const) {
    const value = assessment.quality[dimension];
    if (value !== undefined && (!Number.isFinite(value) || value < QUALITY_GATE_THRESHOLDS[dimension] || value > 10)) {
      gates.push({ gateId, passed: false, message: `${dimension.replaceAll("_", " ")} below movement standard — regress.` });
    }
  }
  const scores = Object.values(assessment.quality).filter((v): v is number => v !== undefined);
  if (scores.some(v => !Number.isFinite(v) || v < 0 || v > 10) ||
      !Number.isFinite(assessment.painSeverity) || assessment.painSeverity < 0 || assessment.painSeverity > 10) {
    gates.push({ gateId: "skill_demand", passed: false, message: "Invalid assessment — reassess before progression." });
  }
  const overallScore =
    scores.length > 0
      ? scores.reduce((a, b) => a + b, 0) / scores.length
      : 0;

  const passed = gates.every((g) => g.passed);

  return { passed, gates, overallScore };
}

export function shouldProgressMovement(
  assessment: MovementAssessment,
  currentLevel: ProgressionLevel,
  options?: { readiness?: "green" | "amber" | "red"; trainingAge?: TrainingAge }
): boolean {
  const evaluation = evaluateMovementQuality(assessment);
  if (!evaluation.passed) return false;

  if (assessment.painSeverity > 0) return false;

  const readiness = options?.readiness ?? "green";
  if (readiness !== "green") return false;

  const cap = options?.trainingAge
    ? TRAINING_AGE_CAP[options.trainingAge]
    : 5;
  if (currentLevel >= cap) return false;

  const stable = assessment.stableSessions ?? 0;
  if (stable < 2) return false;

  if (assessment.progressionLevel !== currentLevel) return false;
  if (["control", "position", "repeatability", "range_of_motion", "stability", "pain_free"].some(key => assessment.quality[key as MovementQualityDimension] === undefined)) return false;

  return evaluation.overallScore >= 7;
}

export function shouldRegressMovement(
  assessment: MovementAssessment,
  options?: {
    readiness?: "green" | "amber" | "red";
    painSeverity?: number;
  }
): boolean {
  const pain = options?.painSeverity ?? assessment.painSeverity;
  if (pain > 3) return true;

  const evaluation = evaluateMovementQuality(assessment);
  if (!evaluation.passed) return true;

  const readiness = options?.readiness ?? "green";
  if (readiness === "red" && assessment.progressionLevel > 2) return true;

  return false;
}

export function rankMovementPriorities(
  requirements: MovementRequirement[],
  options?: {
    missionIntent?: TrainingIntent;
    primaryGoal?: Goal;
    athleticDebt?: Partial<Record<AthleticQuality, number>>;
    painAreas?: Contraindication[];
  }
): MovementPriorityRank[] {
  const missionWeights = options?.missionIntent
    ? MISSION_PATTERN_WEIGHTS[options.missionIntent] ?? {}
    : {};
  const goalWeights = options?.primaryGoal
    ? GOAL_PATTERN_WEIGHTS[options.primaryGoal] ?? {}
    : {};

  const painPatternsToDeprioritise: MovementPattern[] = [];
  if (options?.painAreas?.includes("knee")) {
    painPatternsToDeprioritise.push("jump", "lunge", "squat");
  }
  if (options?.painAreas?.includes("lower_back")) {
    painPatternsToDeprioritise.push("hinge", "jump");
  }
  if (options?.painAreas?.includes("shoulder")) {
    painPatternsToDeprioritise.push("push", "throw");
  }

  return requirements
    .map((requirement) => {
      let score = requirement.priority === "required" ? 100 : requirement.priority === "preferred" ? 70 : 40;

      const patternKey = canonicalPattern(requirement.pattern);
      const missionBoost = missionWeights[requirement.pattern] ?? missionWeights[patternKey] ?? 1;
      const goalBoost = goalWeights[requirement.pattern] ?? goalWeights[patternKey] ?? 1;
      score *= missionBoost * goalBoost;

      for (const quality of requirement.qualities) {
        const debt = options?.athleticDebt?.[quality] ?? 0;
        score += debt * 5;
      }

      if (painPatternsToDeprioritise.includes(requirement.pattern)) {
        score *= 0.35;
      }

      if (requirement.freshRequired) {
        score += 5;
      }

      return { ...requirement, score };
    })
    .sort((a, b) => b.score - a.score);
}

export function buildMovementEngineContext(
  athlete: Athlete,
  state: AthleteState,
  overrides?: Partial<MovementEngineContext>
): MovementEngineContext {
  const readiness = calculateReadiness(state);
  return {
    blueprintId: overrides?.blueprintId ?? inferBlueprintId(athlete, state),
    readiness: overrides?.readiness ?? readiness.status,
    painAreas: overrides?.painAreas ?? activePainContraindications(state),
    availableEquipment: overrides?.availableEquipment ?? athlete.equipmentAccess,
    availableMinutes: overrides?.availableMinutes ?? state.availableMinutes,
    missionIntent: overrides?.missionIntent,
  };
}

export function getRankedRequirementsForAthlete(
  athlete: Athlete,
  state: AthleteState,
  options?: { missionIntent?: TrainingIntent; blueprintId?: BlueprintId; readiness?: "green" | "amber" | "red" }
): MovementPriorityRank[] {
  const ctx = buildMovementEngineContext(athlete, state, {
    missionIntent: options?.missionIntent,
    blueprintId: options?.blueprintId,
    readiness: options?.readiness,
  });
  const requirements = getMovementRequirementsForBlueprint(ctx.blueprintId, ctx);
  return rankMovementPriorities(requirements, {
    missionIntent: options?.missionIntent,
    primaryGoal: athlete.goals[0],
    painAreas: ctx.painAreas,
  });
}

/** Evaluate exercise fit against a movement requirement via Exercise Graph */
export function evaluateExerciseForMovementRequirement(
  exercise: Exercise,
  requirement: MovementRequirement,
  options?: {
    blueprintId?: BlueprintId;
    excludeContraindications?: Contraindication[];
    maxJointStress?: ExerciseSearchCriteria["maxJointStress"];
  }
): MovementRequirementFit {
  const { graph } = resolveExercise(exercise);
  return exerciseFulfillsMovementRequirement(graph, requirement, options);
}

/** Rank exercises for a movement requirement using graph metadata */
export function rankExercisesForMovementRequirement(
  exercises: Exercise[],
  requirement: MovementRequirement,
  options?: {
    blueprintId?: BlueprintId;
    excludeContraindications?: Contraindication[];
    maxJointStress?: ExerciseSearchCriteria["maxJointStress"];
  }
): Array<{ exercise: Exercise; fit: MovementRequirementFit }> {
  const graphs = exercises.map((e) => resolveExercise(e).graph);
  const ranked = rankGraphNodesForRequirement(graphs, requirement, options);
  return ranked.map((entry) => ({
    exercise: exercises.find((e) => e.id === entry.graph.id)!,
    fit: entry.fit,
  }));
}
