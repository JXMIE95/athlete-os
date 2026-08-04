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

export type Batch1Spec = {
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
  aliases?: string[];
  difficulty?: number;
  fatigueCost?: number;
  recoveryCost?: number;
  setup?: string[];
  execution?: string[];
  breathing?: string;
  mobilityRequirements?: string[];
};

const PREP_DEFAULTS: Omit<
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
  databaseCategory: "movement_prep",
  primaryGoal: "mobility",
  movementIntent: ["improve_mobility", "restore_recovery"],
  difficulty: 1,
  fatigueCost: 8,
  recoveryCost: 3,
  secondaryMuscles: [],
};

export function batch1Exercise(spec: Batch1Spec): CompactExerciseInput {
  const painModifiers: PainModifier[] = spec.painSwap
    ? [
        {
          area: spec.painSwap.area,
          action: "swap",
          severity: 3,
          swapTo: spec.painSwap.swapTo,
        },
      ]
    : spec.contraindications[0]
      ? [
          {
            area: spec.contraindications[0],
            action: "swap",
            severity: 3,
            swapTo: spec.regressions[0] ?? spec.alternatives[0],
          },
        ]
      : [];

  const loadModifiers = [
    spec.equipmentSwap ?? "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10",
  ];

  return {
    ...PREP_DEFAULTS,
    databaseCategory: spec.databaseCategory ?? "movement_prep",
    secondaryMuscles: spec.secondaryMuscles ?? [],
    difficulty: spec.difficulty ?? 1,
    fatigueCost: spec.fatigueCost ?? 8,
    recoveryCost: spec.recoveryCost ?? 3,
    aliases: spec.aliases ?? [],
    jointStress: spec.jointStress ?? { knee: "low", lowerBack: "low" },
    setup: spec.setup,
    execution: spec.execution,
    breathing: spec.breathing,
    mobilityRequirements: spec.mobilityRequirements,
    painModifiers,
    loadModifiers,
    ...spec,
  };
}
