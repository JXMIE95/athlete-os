import { EXERCISES } from "../data/exerciseLibrary";
import type { Athlete } from "../types/athlete";
import type { Exercise, Equipment } from "../types/exercise";
import type { MovementPattern } from "../types/movement";
import type { Prescription } from "../types/prescription";
import type { SessionExercise } from "../types/sessionExercise";
import type { SessionPhase } from "../types/sessionPhase";
import type { AthleteState } from "../types/state";
import type { ReadinessReport } from "./readiness";

type PrepSlot = {
  phase: SessionPhase;
  exerciseId: string;
  rationale: string;
};

const FLOW_PREP_IDS = new Set([
  "movement-prep",
  "box-breathing-recovery",
  "recovery-walk",
  "zone2-run",
  "bike-zone2",
  "rower-zone2",
]);

const PATTERN_PREP: Partial<
  Record<
    MovementPattern,
    { activate: string[]; mobilize: string[] }
  >
> = {
  squat: {
    activate: ["glute-bridge", "hip-cars"],
    mobilize: ["deep-squat-hold", "worlds-greatest-stretch"],
  },
  hinge: {
    activate: ["hip-hinge-dowel", "glute-bridge"],
    mobilize: ["worlds-greatest-stretch", "cat-cow"],
  },
  lunge: {
    activate: ["glute-bridge", "split-squat"],
    mobilize: ["worlds-greatest-stretch", "half-kneeling-hip-flexor-mob"],
  },
  push: {
    activate: ["band-pull-apart", "scap-push-up"],
    mobilize: ["wall-angels", "cat-cow"],
  },
  pull: {
    activate: ["band-pull-apart", "dead-bug"],
    mobilize: ["cat-cow", "bench-t-spine-stretch"],
  },
  jump: {
    activate: ["march-skip", "glute-bridge"],
    mobilize: ["ankle-cars", "hip-cars"],
  },
  sprint: {
    activate: ["march-skip", "a-skip"],
    mobilize: ["ankle-cars", "hip-cars"],
  },
  core: {
    activate: ["dead-bug", "bird-dog"],
    mobilize: ["cat-cow", "t-spine-rotation"],
  },
  carry: {
    activate: ["dead-bug", "glute-bridge"],
    mobilize: ["worlds-greatest-stretch"],
  },
};

const DEFAULT_ACTIVATE = ["hip-cars", "band-pull-apart", "glute-bridge"];
const DEFAULT_MOBILIZE = ["worlds-greatest-stretch", "cat-cow", "ankle-cars"];
const RAISE_OPTIONS = ["movement-prep", "march-skip", "breathing-ladder-warmup"];

function hasEquipment(exercise: Exercise, available: Equipment[]): boolean {
  if (exercise.equipment.includes("bodyweight")) return true;
  if (exercise.equipment.includes("none")) return true;
  return exercise.equipment.some((item) => available.includes(item));
}

function prepPrescription(
  exercise: Exercise,
  phase: SessionPhase,
  readiness: ReadinessReport["status"]
): Prescription {
  if (FLOW_PREP_IDS.has(exercise.id)) {
    return {
      duration: exercise.id === "movement-prep" ? "5 min" : "3 min",
      notes:
        phase === "raise"
          ? "Raise pulse gradually — smooth and controlled."
          : "Quality movement — breathe and own each position.",
      estimatedMinutes: exercise.id === "movement-prep" ? 5 : 3,
    };
  }

  const sets = readiness === "red" ? 2 : readiness === "amber" ? 2 : 2;
  const reps =
    phase === "mobilize"
      ? "5/side"
      : phase === "activate"
        ? "10-12"
        : "8-10";

  return {
    sets,
    reps,
    rest: "30 sec",
    targetRPE: 3,
    loadStrategy: "technique",
    notes:
      phase === "activate"
        ? "Light activation — feel the target muscles switch on."
        : "Mobilize — quality ROM, no forcing.",
    estimatedMinutes: 3,
  };
}

function pickAvailable(
  ids: string[],
  athlete: Athlete,
  used: Set<string>
): Exercise | null {
  for (const id of ids) {
    if (used.has(id)) continue;
    const exercise = EXERCISES[id];
    if (!exercise) continue;
    if (!hasEquipment(exercise, athlete.equipmentAccess)) continue;
    return exercise;
  }
  return null;
}

function drillCount(readiness: ReadinessReport["status"]): {
  activate: number;
  mobilize: number;
} {
  if (readiness === "red") return { activate: 2, mobilize: 3 };
  if (readiness === "amber") return { activate: 3, mobilize: 2 };
  return { activate: 2, mobilize: 1 };
}

function buildPatternPool(patterns: MovementPattern[]): {
  activate: string[];
  mobilize: string[];
} {
  const activate: string[] = [];
  const mobilize: string[] = [];

  for (const pattern of patterns) {
    const pool = PATTERN_PREP[pattern];
    if (!pool) continue;
    activate.push(...pool.activate);
    mobilize.push(...pool.mobilize);
  }

  if (activate.length === 0) activate.push(...DEFAULT_ACTIVATE);
  if (mobilize.length === 0) mobilize.push(...DEFAULT_MOBILIZE);

  return { activate, mobilize };
}

export function buildUniversalPrepBlock({
  athlete,
  state,
  readiness,
  primaryPatterns,
  excludeIds = new Set<string>(),
}: {
  athlete: Athlete;
  state: AthleteState;
  readiness: ReadinessReport;
  primaryPatterns: MovementPattern[];
  excludeIds?: Set<string>;
}): { exercises: SessionExercise[]; reasons: string[]; prepFocus: string } {
  const used = new Set(excludeIds);
  const reasons: string[] = [];
  const slots: PrepSlot[] = [];
  const counts = drillCount(readiness.status);
  const pool = buildPatternPool(primaryPatterns);

  const raise = pickAvailable(RAISE_OPTIONS, athlete, used);
  if (raise) {
    slots.push({
      phase: "raise",
      exerciseId: raise.id,
      rationale: "Raise body temperature and pulse before loading.",
    });
    used.add(raise.id);
  }

  let activateAdded = 0;
  for (const id of pool.activate) {
    if (activateAdded >= counts.activate) break;
    const exercise = pickAvailable([id], athlete, used);
    if (!exercise) continue;
    slots.push({
      phase: "activate",
      exerciseId: exercise.id,
      rationale: `Activate ${exercise.movementPattern} pattern for today's work.`,
    });
    used.add(exercise.id);
    activateAdded += 1;
  }

  let mobilizeAdded = 0;
  for (const id of pool.mobilize) {
    if (mobilizeAdded >= counts.mobilize) break;
    const exercise = pickAvailable([id], athlete, used);
    if (!exercise) continue;
    slots.push({
      phase: "mobilize",
      exerciseId: exercise.id,
      rationale: `Open ROM for ${exercise.movementPattern} before training.`,
    });
    used.add(exercise.id);
    mobilizeAdded += 1;
  }

  if (slots.length === 0) {
    return { exercises: [], reasons: [], prepFocus: "" };
  }

  const patternLabel =
    primaryPatterns.length > 0 ? primaryPatterns.join(", ") : "general movement";

  reasons.push(
    `Universal prep block: ${slots.length} drills (${readiness.status} readiness).`,
    `Prep targets today's patterns: ${patternLabel}.`
  );

  if (readiness.status === "amber") {
    reasons.push("Amber readiness — extra activation and mobilization prescribed.");
  } else if (readiness.status === "red") {
    reasons.push("Red readiness — prep-heavy entry; loading stays conservative.");
  }

  if (state.soreness >= 7) {
    reasons.push("High soreness — additional tissue prep before main work.");
  }

  const exercises: SessionExercise[] = slots.map((slot) => {
    const exercise = EXERCISES[slot.exerciseId]!;
    return {
      id: `${exercise.id}-prep-${slot.phase}`,
      exercise,
      prescription: prepPrescription(exercise, slot.phase, readiness.status),
      selectionReason: slot.rationale,
      sessionPhase: slot.phase,
    };
  });

  const prepFocus = `Raise → Activate → Mobilize for ${patternLabel}`;

  return { exercises, reasons, prepFocus };
}

export function inferPrimaryPatterns(
  exercises: SessionExercise[]
): MovementPattern[] {
  const patterns = exercises
    .filter((entry) =>
      ["strength", "power", "skill"].includes(entry.exercise.category)
    )
    .slice(0, 4)
    .map((entry) => entry.exercise.movementPattern);

  return [...new Set(patterns)];
}
