import type { PainModifier } from "../../../../types/exerciseGraph";
import type {
  CompactExerciseInput,
  DatabaseCategory,
} from "../../../../types/masterExercise";
import type {
  Contraindication,
  Equipment,
  MuscleGroup,
} from "../../../../types/exercise";
import type { MovementPattern } from "../../../../types/movement";
import type { TrainingIntent } from "../../../../types/intent";
import type { AthleticQuality } from "../../../../types/movement";

export type Batch4Spec = {
  id: string;
  name: string;
  subcategory: string;
  databaseCategory?: DatabaseCategory;
  movementPattern: MovementPattern;
  equipment: Equipment[];
  primaryMuscles: MuscleGroup[];
  secondaryMuscles?: MuscleGroup[];
  contraindications: Contraindication[];
  progressions: string[];
  regressions: string[];
  alternatives: [string, string, ...string[]];
  prerequisites: string[];
  coachingCues: [string, string, ...string[]];
  commonMistakes: [string, string, ...string[]];
  jointStress: CompactExerciseInput["jointStress"];
  transferScore: number;
  recoveryCost?: number;
  movementIntent?: TrainingIntent[];
  primaryQuality?: AthleticQuality;
  secondaryQualities?: AthleticQuality[];
  painSwap?: { area: Contraindication; swapTo: string };
  equipmentSwap?: string;
  primaryGoal?: CompactExerciseInput["primaryGoal"];
  aliases?: string[];
  difficulty?: number;
  fatigueCost?: number;
  blueprints?: CompactExerciseInput["blueprints"];
  setup?: string[];
  execution?: string[];
  breathing?: string;
  mobilityRequirements?: string[];
};

const CONDITIONING_SUBS = new Set([
  "Conditioning",
  "Bike",
  "Row",
  "Ski",
  "Sled",
  "Farmer Carry",
  "Intervals",
  "Tempo",
  "Zone 2",
]);

const ROBUSTNESS_SUBS = new Set([
  "Robustness",
  "ATG",
  "Tendon",
  "Foot",
  "Ankle",
  "Calf",
  "Achilles",
  "Hip Flexor",
  "Hamstrings",
  "VMO",
  "Posterior Chain",
]);

function defaultsForSub(sub: string): Partial<CompactExerciseInput> {
  if (CONDITIONING_SUBS.has(sub)) {
    return {
      databaseCategory: "conditioning",
      primaryGoal: "conditioning",
      movementIntent: ["develop_capacity", "restore_recovery"],
      difficulty: 3,
      fatigueCost: 45,
      recoveryCost: 35,
      primaryQuality: "endurance",
      transferScore: 82,
    };
  }
  if (ROBUSTNESS_SUBS.has(sub)) {
    return {
      databaseCategory: "movement_prep",
      primaryGoal: "tendon_capacity",
      movementIntent: ["develop_capacity", "improve_mobility", "restore_recovery"],
      difficulty: 2,
      fatigueCost: 18,
      recoveryCost: 10,
      primaryQuality: "robustness",
      transferScore: 76,
    };
  }
  return {
    databaseCategory: "core",
    primaryGoal: "strength",
    movementIntent: ["develop_lower_force", "restore_recovery"],
    difficulty: 3,
    fatigueCost: 35,
    recoveryCost: 22,
    primaryQuality: "stability",
    transferScore: 80,
  };
}

export function batch4Exercise(spec: Batch4Spec): CompactExerciseInput {
  const defaults = defaultsForSub(spec.subcategory);
  const db = spec.databaseCategory ?? defaults.databaseCategory ?? "core";
  const isConditioning = db === "conditioning";
  const isRobustness = db === "movement_prep";

  const painModifiers: PainModifier[] = spec.painSwap
    ? [{ area: spec.painSwap.area, action: "swap", severity: 4, swapTo: spec.painSwap.swapTo }]
    : spec.contraindications[0]
      ? [
          {
            area: spec.contraindications[0],
            action: "swap",
            severity: 4,
            swapTo: spec.regressions[0] ?? spec.alternatives[0],
          },
        ]
      : [];

  const loadModifiers = [
    spec.equipmentSwap ??
      (isConditioning
        ? "No machine: use run or bike alternative from graph"
        : isRobustness
          ? "No equipment: use bodyweight regression from graph"
          : "No cable or band: use pallof or plank alternative from graph"),
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10",
  ];

  const movementIntent =
    spec.movementIntent ??
    defaults.movementIntent ??
    (["develop_lower_force", "restore_recovery"] as TrainingIntent[]);

  return {
    ...spec,
    databaseCategory: db,
    primaryGoal: spec.primaryGoal ?? defaults.primaryGoal ?? "strength",
    movementIntent,
    secondaryMuscles: spec.secondaryMuscles ?? ["core"],
    difficulty: spec.difficulty ?? defaults.difficulty ?? 3,
    fatigueCost: spec.fatigueCost ?? defaults.fatigueCost ?? 35,
    recoveryCost: spec.recoveryCost ?? defaults.recoveryCost ?? 22,
    transferScore: spec.transferScore,
    primaryQuality: spec.primaryQuality ?? defaults.primaryQuality ?? "stability",
    secondaryQualities: spec.secondaryQualities,
    aliases: spec.aliases ?? [],
    painModifiers,
    loadModifiers,
  };
}
