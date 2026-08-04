import type { TrainingIntent } from "../../types/intent";
import type { AthleticQuality, BlueprintId, MovementPattern } from "../../types/movement";
import { canonicalPattern } from "../../types/movement";
import type {
  Contraindication,
  Equipment,
  Exercise,
  ExerciseCategory,
} from "../../types/exercise";
import type { PainModifier } from "../../types/exerciseGraph";
import type {
  CompactExerciseInput,
  DatabaseCategory,
  ExerciseProgramming,
  MasterExercise,
  SportTag,
} from "../../types/masterExercise";
import { MASTER_EXERCISE_SCHEMA_VERSION } from "../../types/masterExercise";
import { applyGoldStandard } from "./goldStandard";
import { EXERCISE_VIDEO_MAP } from "../exerciseVideoMap.generated";
import { resolveExerciseVideoUrl } from "../exerciseVideoLibrary";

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

const DB_TO_SLOT: Record<DatabaseCategory, ExerciseCategory> = {
  movement_prep: "warmup",
  lower_body: "strength",
  upper_body: "strength",
  power: "power",
  speed: "skill",
  core: "accessory",
  conditioning: "conditioning",
  recovery: "mobility",
};

const PATTERN_ERRORS: Partial<Record<MovementPattern, string[]>> = {
  squat: ["Knees collapse inward", "Losing brace at bottom", "Good morning out of hole"],
  hinge: ["Rounding lumbar spine", "Squatting the hinge", "Hyperextending at lockout"],
  push: ["Ribs flare", "Elbows flare to 90°", "No scapular control"],
  pull: ["Shrugging instead of pulling", "Using momentum", "Incomplete range"],
  jump: ["Stiff landings", "Volume after quality drops", "No hip extension on takeoff"],
  locomotion: ["Overstriding", "Tension in upper body at speed", "Poor recovery between reps"],
};

const PROGRAMMING_BY_GOAL: Record<
  Exercise["primaryGoal"],
  ExerciseProgramming
> = {
  strength: {
    repRange: "3-8",
    setRange: "3-5",
    tempo: "controlled eccentric",
    rpe: "7-9",
    rest: "2-3 min",
    frequency: "2-3×/week per pattern",
  },
  power: {
    repRange: "1-5",
    setRange: "3-6",
    tempo: "explosive intent",
    rpe: "6-8",
    rest: "2-4 min",
    frequency: "2-3×/week when fresh",
  },
  hypertrophy: {
    repRange: "8-15",
    setRange: "3-4",
    tempo: "3-1-1-0",
    rpe: "7-8",
    rest: "60-90 sec",
    frequency: "2×/week per muscle group",
  },
  conditioning: {
    repRange: "time or distance",
    setRange: "1-6 intervals",
    tempo: "sustainable pace",
    rpe: "6-8",
    rest: "1:1 work:rest",
    frequency: "3-5×/week",
  },
  mobility: {
    repRange: "5-12",
    setRange: "2-4",
    tempo: "slow owned ROM",
    rpe: "4-6",
    rest: "30-60 sec",
    frequency: "daily or pre-session",
  },
  skill: {
    repRange: "10-30m or 3-8 reps",
    setRange: "4-8",
    tempo: "quality contacts",
    rpe: "7-9",
    rest: "full walk-back",
    frequency: "2-4×/week",
  },
  tendon_capacity: {
    repRange: "8-20",
    setRange: "2-4",
    tempo: "slow eccentric",
    rpe: "5-7",
    rest: "45-90 sec",
    frequency: "4-6×/week micro-dose",
  },
};

function blueprintCompat(
  db: DatabaseCategory,
  goal: Exercise["primaryGoal"]
): BlueprintId[] {
  const all: BlueprintId[] = [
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
  if (db === "recovery" || db === "movement_prep") {
    return [
      "athletic-foundation",
      "longevity",
      "return-to-sport",
      "running",
      "hybrid",
      "strength",
      "performance",
    ];
  }
  if (db === "speed" || db === "power") {
    return ["performance", "hybrid", "running", "athletic-foundation", "strength"];
  }
  if (db === "conditioning") {
    return ["hybrid", "fat-loss", "running", "hyrox", "performance", "longevity"];
  }
  if (goal === "tendon_capacity") return all.filter((b) => b !== "fat-loss");
  return all.filter((b) => b !== "return-to-sport");
}

function sportsFor(db: DatabaseCategory, pattern: MovementPattern): SportTag[] {
  const sports: SportTag[] = ["general"];
  if (db === "speed" || pattern === "locomotion") sports.push("running", "field", "team");
  if (db === "power" || pattern === "jump") sports.push("field", "court", "olympic");
  if (db === "conditioning") sports.push("running", "hyrox");
  if (pattern === "hinge" && db === "power") sports.push("olympic");
  return [...new Set(sports)];
}

function transferScore(
  db: DatabaseCategory,
  pattern: MovementPattern,
  difficulty: number
): number {
  let base = 55;
  if (db === "speed") base = 72;
  else if (db === "power" && pattern === "jump") base = 82;
  else if (db === "lower_body" && pattern === "squat") base = 78;
  else if (db === "upper_body") base = 72;
  else if (db === "movement_prep" || db === "recovery") base = 52;
  else if (db === "conditioning") base = 60;
  return Math.min(100, Math.max(25, base - Math.max(0, difficulty - 4) * 3));
}

function painModifiersFor(input: CompactExerciseInput): PainModifier[] {
  const mods: PainModifier[] = [];
  const pattern = canonicalPattern(input.movementPattern);

  if (input.contraindications.includes("knee") && input.regressions[0]) {
    mods.push({
      area: "knee",
      action: "swap",
      severity: 4,
      swapTo: input.regressions[0],
    });
  }
  if (input.contraindications.includes("shoulder") && pattern === "push") {
    const landmine = input.alternatives.find((id) => id.includes("landmine"));
    mods.push({
      area: "shoulder",
      action: "swap",
      severity: 3,
      swapTo: landmine ?? input.regressions[0] ?? input.alternatives[0],
    });
  }
  if (input.contraindications.includes("lower_back") && pattern === "hinge") {
    mods.push({
      area: "lower_back",
      action: "swap",
      severity: 4,
      swapTo: input.alternatives.find((id) => id.includes("trap")) ?? input.regressions[0],
    });
  }
  return mods;
}

function secondaryQualities(
  pattern: MovementPattern,
  primary: AthleticQuality
): AthleticQuality[] {
  const map: Partial<Record<MovementPattern, AthleticQuality[]>> = {
    squat: ["stability", "balance"],
    hinge: ["robustness", "power"],
    push: ["stability", "coordination"],
    pull: ["robustness", "stability"],
    jump: ["elasticity", "power"],
    locomotion: ["speed", "coordination"],
    carry: ["work_capacity", "stability"],
    rotate: ["coordination", "mobility"],
    brace: ["stability", "robustness"],
    mobility: ["robustness", "longevity"],
  };
  return (map[pattern] ?? []).filter((q) => q !== primary).slice(0, 4);
}

export function defineMaster(input: CompactExerciseInput): MasterExercise {
  const pattern = canonicalPattern(input.movementPattern);
  const primaryQuality =
    input.primaryQuality ?? GOAL_TO_QUALITY[input.primaryGoal];
  const cues =
    input.coachingCues ??
    [
      `Own ${pattern} position before adding load`,
      "Quality reps — stop before breakdown",
      "Breathe behind brace; no breath holding",
    ];
  const mistakes =
    input.commonMistakes ??
    (PATTERN_ERRORS[pattern] ?? [
      "Rushing reps",
      "Sacrificing position for load",
      "Ignoring pain signals",
    ]);

  const base = {
    version: MASTER_EXERCISE_SCHEMA_VERSION,
    id: input.id,
    slug: input.id,
    name: input.name,
    aliases: input.aliases ?? [],

    databaseCategory: input.databaseCategory,
    subcategory: input.subcategory,
    category: input.category ?? DB_TO_SLOT[input.databaseCategory],
    equipment: input.equipment,
    primaryGoal: input.primaryGoal,

    movementPattern: input.movementPattern,
    movementIntent: input.movementIntent,
    movementComplexity: input.movementComplexity ?? input.difficulty,
    skillLevel: input.skillLevel ?? input.difficulty,

    primaryQuality,
    secondaryQualities:
      input.secondaryQualities ?? secondaryQualities(pattern, primaryQuality),
    transferScore:
      input.transferScore ?? transferScore(input.databaseCategory, pattern, input.difficulty),

    programming: {
      ...PROGRAMMING_BY_GOAL[input.primaryGoal],
      ...input.programming,
    },

    primaryMuscles: input.primaryMuscles,
    secondaryMuscles: input.secondaryMuscles,
    jointStress: input.jointStress ?? { knee: "low", lowerBack: "low" },
    mobilityRequirements:
      input.mobilityRequirements ??
      (pattern === "squat"
        ? ["ankle dorsiflexion", "hip flexion"]
        : pattern === "hinge"
          ? ["hip hinge pattern", "hamstring length"]
          : []),

    fatigueCost: input.fatigueCost,
    recoveryCost: input.recoveryCost,
    difficulty: input.difficulty,

    blueprints: input.blueprints ?? blueprintCompat(input.databaseCategory, input.primaryGoal),
    sports: input.sports ?? sportsFor(input.databaseCategory, pattern),
    missionCompatibility: input.movementIntent,

    coachingTier: "standard" as const,
    setup: input.setup ?? [`Set up for ${input.name} with stable base`],
    execution: input.execution ?? [`Execute ${input.name} with control and full intent`],
    coachingCues: cues,
    commonMistakes: mistakes,
    breathing: input.breathing ?? "Exhale through sticking point; inhale at reset",

    contraindications: input.contraindications,
    painModifiers: input.painModifiers ?? painModifiersFor(input),
    loadModifiers: input.loadModifiers ?? ["Reduce load 10-20% when readiness amber", "Swap regression when pain ≥4"],

    progressions: input.progressions,
    regressions: input.regressions,
    alternatives: input.alternatives,
    prerequisites: input.prerequisites ?? ["Pain-free ROM", "Pattern awareness"],
  };

  return applyGoldStandard(base);
}

export function masterToExercise(master: MasterExercise): Exercise {
  const videoUrl =
    master.videoUrl ??
    EXERCISE_VIDEO_MAP[master.id] ??
    resolveExerciseVideoUrl(master);

  return {
    id: master.id,
    name: master.name,
    category: master.category,
    movementPattern: master.movementPattern,
    equipment: master.equipment,
    primaryGoal: master.primaryGoal,
    intents: master.movementIntent,
    difficulty: master.difficulty,
    fatigueScore: master.fatigueCost,
    recoveryScore: master.recoveryCost,
    primaryMuscles: master.primaryMuscles,
    secondaryMuscles: master.secondaryMuscles,
    contraindications: master.contraindications,
    coachingCues: master.coachingCues,
    alternatives: master.alternatives,
    progressionOptions: master.progressions,
    regressionOptions: master.regressions,
    jointStress: master.jointStress,
    coachingTier: master.coachingTier,
    transferScore: master.transferScore,
    videoUrl,
  };
}

export function masterToRecordKey(id: string): string {
  const camel = id.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
  const key = camel.replace(/-/g, "");
  return /^\d/.test(key) ? `ex${key.charAt(0).toUpperCase()}${key.slice(1)}` : key;
}

export function mastersToExerciseRecord(
  masters: MasterExercise[]
): Record<string, Exercise> {
  const record: Record<string, Exercise> = {};
  for (const master of masters) {
    const key = masterToRecordKey(master.id);
    record[key] = masterToExercise(master);
  }
  return record;
}

export function legacyToCompact(
  exercise: Exercise,
  databaseCategory: DatabaseCategory,
  subcategory: string
): CompactExerciseInput {
  return {
    id: exercise.id,
    name: exercise.name,
    databaseCategory,
    subcategory,
    movementPattern: exercise.movementPattern,
    equipment: exercise.equipment,
    primaryGoal: exercise.primaryGoal,
    movementIntent: [...exercise.intents],
    difficulty: exercise.difficulty,
    fatigueCost: exercise.fatigueScore,
    recoveryCost: exercise.recoveryScore,
    primaryMuscles: [...exercise.primaryMuscles],
    secondaryMuscles: [...exercise.secondaryMuscles],
    contraindications: [...exercise.contraindications],
    progressions: [...exercise.progressionOptions],
    regressions: [...exercise.regressionOptions],
    alternatives: [...exercise.alternatives],
    coachingCues: [...exercise.coachingCues],
    jointStress: { ...exercise.jointStress },
    category: exercise.category,
  };
}
