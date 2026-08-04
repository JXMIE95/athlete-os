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

export type Batch2Spec = {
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
  jointStress?: CompactExerciseInput["jointStress"];
  painSwap?: { area: Contraindication; swapTo: string };
  equipmentSwap?: string;
  primaryGoal?: CompactExerciseInput["primaryGoal"];
  movementIntent?: TrainingIntent[];
  aliases?: string[];
  difficulty?: number;
  fatigueCost?: number;
  recoveryCost?: number;
  setup?: string[];
  execution?: string[];
  breathing?: string;
  mobilityRequirements?: string[];
  primaryQuality?: CompactExerciseInput["primaryQuality"];
};

const STRENGTH_DEFAULTS: Omit<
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
  databaseCategory: "lower_body",
  primaryGoal: "strength",
  movementIntent: ["develop_lower_force", "build_muscle"],
  difficulty: 3,
  fatigueCost: 55,
  recoveryCost: 45,
  secondaryMuscles: ["core"],
};

export function batch2Exercise(spec: Batch2Spec): CompactExerciseInput {
  const db = spec.databaseCategory ?? "lower_body";
  const intent =
    spec.movementIntent ??
    (db === "upper_body"
      ? (["develop_upper_force", "build_muscle"] as TrainingIntent[])
      : (["develop_lower_force", "build_muscle"] as TrainingIntent[]));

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
    spec.equipmentSwap ?? "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10",
  ];

  return {
    ...STRENGTH_DEFAULTS,
    databaseCategory: db,
    primaryGoal: spec.primaryGoal ?? STRENGTH_DEFAULTS.primaryGoal,
    movementIntent: intent,
    secondaryMuscles: spec.secondaryMuscles ?? ["core"],
    difficulty: spec.difficulty ?? 3,
    fatigueCost: spec.fatigueCost ?? 55,
    recoveryCost: spec.recoveryCost ?? 45,
    aliases: spec.aliases ?? [],
    jointStress: spec.jointStress ?? { knee: "moderate", lowerBack: "moderate" },
    setup: spec.setup,
    execution: spec.execution,
    breathing: spec.breathing ?? "Brace before rep; exhale through sticking point",
    mobilityRequirements: spec.mobilityRequirements,
    primaryQuality: spec.primaryQuality,
    painModifiers,
    loadModifiers,
    ...spec,
  };
}
