import { listedExerciseLookup } from "./exerciseLimits";
import type { Athlete } from "../types/athlete";
import type { Equipment, Exercise } from "../types/exercise";
import type { TrainingObjective } from "../types/objectives";
import type { TrainingSession } from "../types/session";
import type { SessionExercise } from "../types/sessionExercise";
import type { SessionPhase } from "../types/sessionPhase";
import type { Prescription } from "../types/prescription";
import type { CompletedSessionResult } from "../types/sessionResult";
import type { AthleteState } from "../types/state";
import { calculateReadiness, type ReadinessReport } from "./readiness";
import { enrichSessionExercises } from "./sessionCoaching";
import { estimateSessionMinutes, fitSessionToTimeBudget } from "./sessionDensity";
import { getActivePainAreas } from "./painAdaptation";
import { mostRecentTrainingSession } from "./sessionAdaptation";

export const RECOVERY_OBJECTIVE_ID = "recovery-movement";

export const RECOVERY_OBJECTIVE: TrainingObjective = {
  id: RECOVERY_OBJECTIVE_ID,
  name: "Recovery & Easy Movement",
  intent: "restore_recovery",
  priority: 10,
  urgency: 10,
  fatigueCost: 10,
  recoveryCost: 90,
  canMerge: true,
  canSplit: true,
  canCarryForward: false,
  status: "pending",
};

type RecoveryFocus = "lower" | "upper" | "full";

type RecoverySlot = {
  candidates: string[];
  phase: SessionPhase;
  duration: string;
  note: string;
};

function inferRecoveryFocus(
  sessionHistory: CompletedSessionResult[], now = new Date()
): RecoveryFocus {
  const last = mostRecentTrainingSession(sessionHistory, now);
  if (!last) return "full";

  if (last.objectiveId === "upper-strength") return "upper";
  if (last.objectiveId === "lower-force" || last.objectiveId === "power") {
    return "lower";
  }
  return "full";
}

function locomotionSlot(
  equipment: Equipment[],
  readinessTier: "green" | "amber" | "red"
): RecoverySlot {
  const duration =
    readinessTier === "red" ? "10 min" : readinessTier === "amber" ? "12 min" : "15 min";

  if (equipment.includes("bike")) {
    return {
      candidates: ["easy-spin-recovery", "recovery-walk"],
      phase: "conditioning",
      duration,
      note: "Easy spin — nasal breathing, no strain.",
    };
  }

  if (equipment.includes("pool")) {
    return {
      candidates: ["pool-float-recovery", "pool-recovery-swim", "recovery-walk"],
      phase: "conditioning",
      duration,
      note: "Easy pool work — restore without load.",
    };
  }

  return {
    candidates: ["recovery-walk", "nervous-system-walk-reset", "calf-flush-walk"],
    phase: "conditioning",
    duration,
    note: "Easy walk — conversation pace, flush the legs.",
  };
}

function buildRecoverySlots(
  athlete: Athlete,
  state: AthleteState,
  focus: RecoveryFocus,
  readiness: ReadinessReport
): RecoverySlot[] {
  const slots: RecoverySlot[] = [
    {
      candidates: ["box-breathing-recovery", "box-breathing", "diaphragmatic-breathing"],
      phase: "activate",
      duration: "3 min",
      note: "Downshift breathing before you move.",
    },
    {
      candidates: ["movement-reset-flow", "gentle-flow-reset"],
      phase: "mobilize",
      duration: "5 min",
      note: "Gentle full-body movement — no forcing range.",
    },
  ];

  if (focus === "lower" || focus === "full") {
    slots.push({
      candidates: ["mobility-flow-lower", "hip-flexor-recovery-stretch", "figure-four-stretch"],
      phase: "mobilize",
      duration: "6 min",
      note: "Hips and lower body — stay pain-free.",
    });
  }

  if (focus === "upper" || focus === "full") {
    slots.push({
      candidates: ["mobility-flow-upper", "doorway-chest-stretch", "shoulder-decompression-breath"],
      phase: "mobilize",
      duration: "5 min",
      note: "Upper back and shoulders — easy tissue work.",
    });
  }

  const painAreas = getActivePainAreas(state);
  if (painAreas.some((area) => area.area === "lowerBack" || area.area === "hip")) {
    slots.push({
      candidates: ["supine-pelvic-reset", "childs-pose", "pillow-pigeon"],
      phase: "mobilize",
      duration: "4 min",
      note: "Targeted reset for reported hip/low back stiffness.",
    });
  }

  slots.push(locomotionSlot(athlete.equipmentAccess, readiness.status));
  slots.push({
    candidates: ["gentle-flow-reset", "childs-pose", "legs-up-wall"],
    phase: "recovery",
    duration: "4 min",
    note: "Close with parasympathetic recovery.",
  });
  slots.push({
    candidates: ["session-close-breath", "box-breathing-recovery"],
    phase: "recovery",
    duration: "2 min",
    note: "Finish calm — leave feeling looser, not worked.",
  });

  return slots;
}

function toSessionExercise(
  exercise: Exercise,
  slot: RecoverySlot
): SessionExercise {
  const prescription: Prescription = {
    duration: slot.duration,
    targetRPE: 3,
    loadStrategy: "technique",
    coachingNotes: slot.note,
    notes: slot.note,
    estimatedMinutes: Number(slot.duration.match(/(\d+)/)?.[1] ?? 5),
  };

  return enrichSessionExercises([
    {
      id: `${exercise.id}-recovery`,
      exercise,
      prescription,
      selectionReason: `Recovery day — ${slot.note}`,
      sessionPhase: slot.phase,
    },
  ])[0];
}

export function buildRecoveryDayHint(
  sessionHistory: CompletedSessionResult[] = []
): string {
  const focus = inferRecoveryFocus(sessionHistory);
  const focusLabel =
    focus === "lower"
      ? "lower-body mobility"
      : focus === "upper"
        ? "upper-body mobility"
        : "full-body mobility";

  return `Optional ${focusLabel}, easy movement & breath work`;
}

export function buildRecoveryDaySession({
  athlete,
  state,
  sessionHistory = [],
  readiness = calculateReadiness(state),
  evaluatedAt,
}: {
  athlete: Athlete;
  state: AthleteState;
  sessionHistory?: CompletedSessionResult[];
  readiness?: ReadinessReport;
  evaluatedAt?: string;
}): { session: TrainingSession; reasons: string[] } {
  const parsed = evaluatedAt ? Date.parse(evaluatedAt) : NaN;
  const now = Number.isFinite(parsed) ? new Date(parsed) : new Date();
  const lookup = listedExerciseLookup(athlete, state, readiness);
  const focus = inferRecoveryFocus(sessionHistory, now);
  const slots = buildRecoverySlots(athlete, state, focus, readiness);
  const used = new Set<string>();
  let exercises: SessionExercise[] = [];
  const reasons: string[] = [
    "Recovery day — optional mobility and easy movement session.",
    `Readiness ${readiness.score}/100 (${readiness.status}).`,
  ];

  if (focus !== "full") {
    reasons.push(
      `Mobility emphasis: ${focus} body — informed by your last training session.`
    );
  }

  for (const slot of slots) {
    const exercise = slot.candidates.map(lookup).find(candidate => candidate && !used.has(candidate.id));
    if (!exercise) continue;
    used.add(exercise.id);
    exercises.push(toSessionExercise(exercise, slot));
  }

  if (exercises.length === 0) {
    const fallback = lookup("recovery-walk") ?? lookup("box-breathing-recovery");
    if (fallback) {
      exercises.push(
        toSessionExercise(fallback, {
          candidates: [fallback.id],
          phase: "conditioning",
          duration: "15 min",
          note: "Easy movement flush.",
        })
      );
    }
  }

  const fitted = fitSessionToTimeBudget(exercises, Math.min(35, state.availableMinutes));
  exercises = fitted.exercises;
  reasons.push(...fitted.reasons);
  const duration = estimateSessionMinutes(exercises);

  const focusLabel =
    focus === "lower"
      ? "lower-body mobility"
      : focus === "upper"
        ? "upper-body mobility"
        : "full-body mobility";

  return {
    session: {
      id: `recovery-${now.toISOString().slice(0, 10)}`,
      week: 0,
      day: now.getDay(),
      title: `${athlete.name}'s Recovery Movement`,
      mission:
        "Optional recovery day — breathe, mobilise, and move easy. This does not count toward weekly training missions.",
      duration,
      focus: ["recovery", focusLabel, "optional"],
      exercises,
      sessionIntro: `Recovery day on your schedule. This ${duration}-minute optional session focuses on ${focusLabel}, easy locomotion, and nervous system downshift. It will not advance or complete weekly missions.`,
      prepFocus: "Breath-led movement — stay submaximal throughout.",
      isRecoverySession: true,
      isDeloadSession: readiness.deloadRequired === true,
    },
    reasons,
  };
}
