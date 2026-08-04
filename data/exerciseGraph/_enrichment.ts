import type { Exercise, Contraindication } from "../../types/exercise";
import type { TrainingIntent } from "../../types/intent";
import type {
  AthleticQuality,
  BlueprintId,
  MovementPattern,
} from "../../types/movement";
import { canonicalPattern } from "../../types/movement";
import type {
  ExerciseGraphOverride,
  PainModifier,
} from "../../types/exerciseGraph";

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

const ALL_BLUEPRINTS: BlueprintId[] = [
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

const FOUNDATION_BLUEPRINTS: BlueprintId[] = [
  "athletic-foundation",
  "longevity",
  "return-to-sport",
  "running",
  "hybrid",
  "strength",
  "performance",
];

const PERFORMANCE_BLUEPRINTS: BlueprintId[] = [
  "performance",
  "hybrid",
  "running",
  "athletic-foundation",
  "strength",
];

const STRENGTH_BLUEPRINTS: BlueprintId[] = [
  "strength",
  "hypertrophy",
  "hybrid",
  "performance",
  "hyrox",
  "fat-loss",
];

const CONDITIONING_BLUEPRINTS: BlueprintId[] = [
  "hybrid",
  "fat-loss",
  "running",
  "hyrox",
  "longevity",
  "performance",
  "athletic-foundation",
];

const PATTERN_SECONDARY: Partial<Record<MovementPattern, AthleticQuality[]>> =
  {
    squat: ["stability", "balance"],
    hinge: ["robustness", "stability"],
    lunge: ["balance", "stability"],
    step: ["balance", "coordination"],
    push: ["stability", "coordination"],
    pull: ["robustness", "stability"],
    jump: ["elasticity", "power", "coordination"],
    land: ["deceleration", "stability", "elasticity"],
    sprint: ["speed", "acceleration", "coordination"],
    locomotion: ["coordination", "acceleration"],
    decelerate: ["deceleration", "stability"],
    change_direction: ["change_of_direction", "coordination", "deceleration"],
    throw: ["power", "coordination"],
    crawl: ["coordination", "stability", "mobility"],
    rotate: ["coordination", "mobility"],
    anti_rotate: ["stability", "robustness"],
    anti_extension: ["stability", "robustness"],
    anti_lateral_flexion: ["stability", "balance"],
    carry: ["work_capacity", "stability"],
    brace: ["stability", "robustness"],
    breathe: ["longevity", "mobility"],
    core: ["stability", "robustness"],
    mobility: ["robustness", "longevity"],
  };

const PATTERN_COMMON_ERRORS: Partial<Record<MovementPattern, string[]>> = {
  squat: [
    "Knees collapse inward under load",
    "Losing midline — chest dumps forward",
    "Bouncing out of the bottom without tension",
  ],
  hinge: [
    "Rounding lumbar spine to reach depth",
    "Squatting the hinge — knees dominate",
    "Hyperextending at lockout instead of glute squeeze",
  ],
  lunge: [
    "Front knee caves or drifts past tolerance",
    "Torso leans away from working leg",
    "Short stride — no hip flexion on back leg",
  ],
  push: [
    "Ribs flare — lumbar extension compensates",
    "Elbows flare to 90° — shoulder impingement risk",
    "No scapular control at start or finish",
  ],
  pull: [
    "Shrugging instead of pulling with back",
    "Using momentum — hips rise on rows",
    "Incomplete range — no scapular depression",
  ],
  jump: [
    "Landing stiff-legged — poor force absorption",
    "Volume continues after contact quality drops",
    "Takeoff without full hip extension",
  ],
  locomotion: [
    "Overstriding — braking forces on contact",
    "Heel recovery too high in acceleration",
    "Tension in shoulders and jaw — not relaxed at speed",
  ],
  mobility: [
    "Forcing ROM with spinal compensation",
    "Holding breath instead of owning position",
    "Rushing reps — no end-range control",
  ],
  rotate: [
    "Rotating from lumbar instead of thoracic/hip",
    "No separation between pelvis and rib cage",
  ],
  carry: [
    "Leaning or side-bending under load",
    "Shrugging — trap dominance over midline",
    "Rushing steps — posture breaks down",
  ],
  core: [
    "Holding breath and bearing down",
    "Sagging hips or piking — position lost",
    "Speed over control on anti-movement work",
  ],
};

const CATEGORY_TIME: Record<Exercise["category"], number> = {
  warmup: 6,
  skill: 12,
  power: 10,
  strength: 15,
  accessory: 9,
  conditioning: 14,
  mobility: 7,
};

const MOBILITY_REQ_BY_PATTERN: Partial<Record<MovementPattern, string[]>> = {
  squat: ["ankle dorsiflexion", "hip flexion", "thoracic extension"],
  hinge: ["hamstring length", "hip hinge pattern", "neutral spine"],
  lunge: ["hip flexion", "ankle stability", "single-leg balance"],
  push: ["shoulder flexion", "thoracic extension", "scapular upward rotation"],
  pull: ["shoulder extension", "scapular retraction"],
  jump: ["ankle stiffness", "hip extension power", "landing mechanics"],
  locomotion: ["hip flexion", "ankle stiffness", "postural control"],
};

function secondaryQualities(exercise: Exercise): AthleticQuality[] {
  const pattern = canonicalPattern(exercise.movementPattern);
  const primary = GOAL_TO_QUALITY[exercise.primaryGoal];
  const qualities = new Set<AthleticQuality>(
    PATTERN_SECONDARY[pattern] ?? []
  );

  if (exercise.category === "conditioning") qualities.add("work_capacity");
  if (exercise.category === "power") qualities.add("elasticity");
  if (exercise.category === "skill") qualities.add("coordination");
  if (exercise.primaryGoal === "tendon_capacity") qualities.add("robustness");
  if (exercise.intents.includes("improve_skill")) qualities.add("skill");
  if (exercise.intents.includes("develop_power")) qualities.add("power");
  if (exercise.intents.includes("restore_recovery")) qualities.add("longevity");

  return [...qualities].filter((q) => q !== primary).slice(0, 4);
}

function blueprintCompatibility(exercise: Exercise): BlueprintId[] {
  const pattern = canonicalPattern(exercise.movementPattern);
  const { category, difficulty, fatigueScore, primaryGoal } = exercise;

  if (category === "mobility" || category === "warmup") {
    return FOUNDATION_BLUEPRINTS;
  }

  if (primaryGoal === "tendon_capacity" || category === "accessory") {
    return ALL_BLUEPRINTS.filter((bp) => bp !== "fat-loss" || fatigueScore < 40);
  }

  if (category === "conditioning") {
    return CONDITIONING_BLUEPRINTS;
  }

  if (category === "skill" || pattern === "locomotion" || pattern === "sprint") {
    return PERFORMANCE_BLUEPRINTS;
  }

  if (category === "power") {
    return [
      "performance",
      "hybrid",
      "athletic-foundation",
      "running",
      "strength",
      "hyrox",
    ];
  }

  if (category === "strength") {
    if (difficulty >= 5 || fatigueScore >= 82) {
      return STRENGTH_BLUEPRINTS.filter(
        (bp) => bp !== "return-to-sport" && bp !== "longevity"
      );
    }
    return STRENGTH_BLUEPRINTS;
  }

  return ALL_BLUEPRINTS;
}

function missionCompatibility(exercise: Exercise): TrainingIntent[] {
  const intents = new Set<TrainingIntent>(exercise.intents);

  if (exercise.category === "mobility" || exercise.primaryGoal === "mobility") {
    intents.add("restore_recovery");
    intents.add("improve_mobility");
  }
  if (exercise.category === "conditioning") {
    intents.add("develop_capacity");
  }
  if (exercise.primaryGoal === "tendon_capacity") {
    intents.add("restore_recovery");
    intents.add("develop_capacity");
  }
  if (exercise.category === "skill" || exercise.category === "power") {
    intents.add("improve_skill");
  }
  if (exercise.category === "strength" && exercise.difficulty <= 3) {
    intents.add("build_muscle");
  }

  return [...intents];
}

function transferScore(exercise: Exercise): number {
  const pattern = canonicalPattern(exercise.movementPattern);
  let base = 50;

  if (pattern === "locomotion" || pattern === "sprint") base = 72;
  else if (pattern === "jump" || pattern === "land") base = 82;
  else if (pattern === "change_direction" || pattern === "decelerate")
    base = 78;
  else if (pattern === "throw" || pattern === "crawl") base = 72;
  else if (exercise.primaryGoal === "strength" && exercise.difficulty >= 3)
    base = 74;
  else if (exercise.primaryGoal === "mobility") base = 58;
  else if (exercise.primaryGoal === "tendon_capacity") base = 52;
  else if (exercise.primaryGoal === "conditioning") base = 60;
  else if (exercise.category === "accessory") base = 48;

  if (exercise.id.includes("atg")) base += 8;
  if (exercise.equipment.includes("bodyweight") && pattern === "locomotion")
    base += 4;

  const difficultyPenalty = Math.max(0, exercise.difficulty - 4) * 2;
  const fatiguePenalty = exercise.fatigueScore > 85 ? 6 : 0;

  return Math.min(100, Math.max(20, base - difficultyPenalty - fatiguePenalty));
}

function timeRequirement(exercise: Exercise): number {
  const base = CATEGORY_TIME[exercise.category];
  if (exercise.category === "skill" && exercise.fatigueScore >= 60) return 15;
  if (exercise.category === "strength" && exercise.fatigueScore >= 80)
    return 18;
  if (exercise.category === "conditioning" && exercise.fatigueScore >= 70)
    return 18;
  if (exercise.category === "accessory") return 8;
  return base;
}

function painModifiersFor(exercise: Exercise): PainModifier[] {
  const mods: PainModifier[] = [];
  const pattern = canonicalPattern(exercise.movementPattern);
  const { contraindications, regressionOptions, alternatives } = exercise;

  const swap = (area: Contraindication, swapTo: string): PainModifier => ({
    area,
    action: "swap",
    severity: 4,
    swapTo,
  });

  const reduceLoad = (area: Contraindication): PainModifier => ({
    area,
    action: "reduce_load",
    severity: 3,
  });

  const reduceRom = (area: Contraindication): PainModifier => ({
    area,
    action: "reduce_rom",
    severity: 3,
  });

  if (contraindications.includes("knee")) {
    if (pattern === "squat" || pattern === "lunge") {
      const regress = regressionOptions[0] ?? alternatives[0];
      if (regress) mods.push(swap("knee", regress));
      else mods.push(reduceRom("knee"));
    }
    if (pattern === "jump" || pattern === "land") {
      const regress = regressionOptions[0] ?? "pogo-hop";
      mods.push({ area: "knee", action: "swap", severity: 3, swapTo: regress });
    }
  }

  if (contraindications.includes("shoulder")) {
    if (pattern === "push" && exercise.difficulty >= 3) {
      const landmine = alternatives.find((id) => id.includes("landmine"));
      const floor = alternatives.find((id) => id.includes("floor") || id.includes("push-up"));
      mods.push(
        swap("shoulder", landmine ?? floor ?? regressionOptions[0] ?? "landmine-press")
      );
    }
    if (pattern === "pull" && exercise.difficulty >= 4) {
      mods.push(
        swap(
          "shoulder",
          regressionOptions[0] ?? "chest-supported-row"
        )
      );
    }
    mods.push(reduceLoad("shoulder"));
  }

  if (contraindications.includes("lower_back")) {
    if (pattern === "hinge") {
      const trap = alternatives.find((id) => id.includes("trap-bar"));
      mods.push(
        swap("lower_back", trap ?? regressionOptions[0] ?? "trap-bar-deadlift")
      );
    }
    mods.push(reduceLoad("lower_back"));
  }

  if (contraindications.includes("hip") && pattern === "squat") {
    mods.push(reduceRom("hip"));
  }

  if (contraindications.includes("ankle") && pattern === "jump") {
    mods.push(reduceRom("ankle"));
  }

  return mods;
}

function commonErrorsFor(exercise: Exercise): string[] {
  const pattern = canonicalPattern(exercise.movementPattern);
  const base = [...(PATTERN_COMMON_ERRORS[pattern] ?? [])];

  if (exercise.category === "power" && exercise.fatigueScore >= 55) {
    base.push("Chasing height or reps after landing quality degrades");
  }
  if (exercise.primaryGoal === "tendon_capacity") {
    base.push("Loading too heavy too soon — tendon work needs patient progression");
  }
  if (exercise.primaryGoal === "mobility") {
    base.push("Using momentum to fake ROM instead of owning the position");
  }
  if (exercise.category === "conditioning") {
    base.push("Sacrificing movement quality for output — pace without positions");
  }

  return [...new Set(base)].slice(0, 5);
}

function mobilityRequirements(exercise: Exercise): string[] {
  const pattern = canonicalPattern(exercise.movementPattern);
  const reqs = [...(MOBILITY_REQ_BY_PATTERN[pattern] ?? [])];

  if (exercise.id.includes("atg") || exercise.id.includes("deep-squat")) {
    reqs.push("knee flexion tolerance", "patellar tendon loading capacity");
  }
  if (exercise.id.includes("overhead") || exercise.name.toLowerCase().includes("overhead")) {
    reqs.push("shoulder flexion", "thoracic extension");
  }
  if (exercise.category === "skill") {
    reqs.push("coordination baseline", "pain-free locomotion");
  }

  return [...new Set(reqs)];
}

function movementIntent(exercise: Exercise): TrainingIntent[] {
  return [...exercise.intents];
}

/** Methodology-aware graph override from legacy exercise data */
export function enrichExerciseOverride(exercise: Exercise): ExerciseGraphOverride {
  const pattern = canonicalPattern(exercise.movementPattern);

  return {
    id: exercise.id,
    source: "graph",

    movementPattern: pattern,
    movementIntent: movementIntent(exercise),
    primaryAthleticQuality: GOAL_TO_QUALITY[exercise.primaryGoal],
    secondaryAthleticQualities: secondaryQualities(exercise),

    primaryMuscles: [...exercise.primaryMuscles],
    secondaryMuscles: [...exercise.secondaryMuscles],

    jointStress: { ...exercise.jointStress },
    movementComplexity: exercise.difficulty,
    skillRequirement: Math.min(5, Math.max(1, exercise.difficulty)),

    equipment: [...exercise.equipment],
    fatigueCost: exercise.fatigueScore,
    recoveryCost: exercise.recoveryScore,
    timeRequirementMinutes: timeRequirement(exercise),
    difficulty: exercise.difficulty,

    prescriptionCategory: exercise.category,
    blueprintCompatibility: blueprintCompatibility(exercise),
    missionCompatibility: missionCompatibility(exercise),

    progressionOptions: [...exercise.progressionOptions],
    regressionOptions: [...exercise.regressionOptions],
    alternatives: [...exercise.alternatives],

    contraindications: [...exercise.contraindications],
    painModifiers: painModifiersFor(exercise),

    transferScore: exercise.transferScore ?? transferScore(exercise),
    coachingTier: exercise.coachingTier,
    mobilityRequirements: mobilityRequirements(exercise),

    coachingCues: [...exercise.coachingCues],
    commonErrors: commonErrorsFor(exercise),
  };
}
