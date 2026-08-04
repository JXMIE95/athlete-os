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

export type Batch3Spec = {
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
  movementIntent?: TrainingIntent[];
  transferScore?: number;
  primaryQuality?: AthleticQuality;
  secondaryQualities?: AthleticQuality[];
  jointStress?: CompactExerciseInput["jointStress"];
  painSwap?: { area: Contraindication; swapTo: string };
  equipmentSwap?: string;
  primaryGoal?: CompactExerciseInput["primaryGoal"];
  aliases?: string[];
  difficulty?: number;
  fatigueCost?: number;
  recoveryCost?: number;
  blueprints?: CompactExerciseInput["blueprints"];
  setup?: string[];
  execution?: string[];
  breathing?: string;
  mobilityRequirements?: string[];
};

const POWER_DEFAULTS: Omit<
  CompactExerciseInput,
  | "id"
  | "name"
  | "subcategory"
  | "movementPattern"
  | "equipment"
  | "primaryMuscles"
  | "contraindications"
  | "progressions"
  | "regressions"
  | "alternatives"
  | "prerequisites"
  | "coachingCues"
  | "commonMistakes"
> = {
  databaseCategory: "power",
  primaryGoal: "power",
  movementIntent: ["develop_power", "improve_skill"],
  difficulty: 3,
  fatigueCost: 50,
  recoveryCost: 40,
  secondaryMuscles: ["core"],
  transferScore: 78,
  primaryQuality: "power",
};

export function batch3Exercise(spec: Batch3Spec): CompactExerciseInput {
  const db = spec.databaseCategory ?? "power";
  const isSpeed = db === "speed";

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
      (isSpeed
        ? "No sled: use resisted sprint or hill sprint from graph"
        : "No Olympic bar: use kettlebell or medicine ball alternative from graph"),
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10",
  ];

  return {
    ...POWER_DEFAULTS,
    databaseCategory: db,
    primaryGoal: spec.primaryGoal ?? (isSpeed ? "skill" : "power"),
    movementIntent:
      spec.movementIntent ??
      (isSpeed
        ? (["improve_skill", "develop_power"] as TrainingIntent[])
        : (["develop_power", "improve_skill"] as TrainingIntent[])),
    secondaryMuscles: spec.secondaryMuscles ?? ["core"],
    difficulty: spec.difficulty ?? 3,
    fatigueCost: spec.fatigueCost ?? (isSpeed ? 45 : 50),
    recoveryCost: spec.recoveryCost ?? (isSpeed ? 35 : 40),
    transferScore: spec.transferScore ?? (isSpeed ? 85 : 78),
    primaryQuality: spec.primaryQuality ?? (isSpeed ? "speed" : "power"),
    secondaryQualities: spec.secondaryQualities,
    aliases: spec.aliases ?? [],
    jointStress: spec.jointStress ?? { knee: "moderate", ankle: "moderate" },
    blueprints: spec.blueprints,
    setup: spec.setup,
    execution: spec.execution,
    breathing: spec.breathing ?? "Brace before output; exhale on effort",
    mobilityRequirements: spec.mobilityRequirements,
    painModifiers,
    loadModifiers,
    ...spec,
  };
}
