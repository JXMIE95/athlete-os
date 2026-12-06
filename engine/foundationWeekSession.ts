import { findExerciseById } from "../data/exerciseLibrary";
import type { Athlete } from "../types/athlete";
import type { AthleteOnboardingSnapshot } from "../types/athleteProgress";
import type { Exercise, ExerciseCategory } from "../types/exercise";
import type { TrainingIntent } from "../types/intent";
import type { AthleticQuality, BlueprintId, MovementRequirement } from "../types/movement";
import type { TrainingObjective } from "../types/objectives";
import type { PrescriptionSlot } from "../types/prescription";
import type { SessionPhase } from "../types/sessionPhase";
import type { AthleteState } from "../types/state";
import type { ExercisePerformanceRecord } from "../types/sessionResult";
import type { StarterExerciseSlot } from "../types/onboarding";
import type { TrainingSession } from "../types/session";
import { shouldUseFoundationWeek } from "./foundationWeekProgress";
import { calculateReadiness } from "./readiness";
import { prescribeSession } from "./prescriptionEngine";
import { enrichSessionExercises } from "./sessionCoaching";
import { assembleFoundationSessionExercises } from "./sessionAssembly";
import { buildPainActivationBlock } from "./painAdaptation";
import { listedExerciseLookup, noAdditionalJointStress } from "./exerciseLimits";
import { resolveExercise } from "./exerciseGraph";
import { foundationWeekTreeLevelCap } from "./movementTreeEngine";
import { estimateSessionMinutes, fitSessionToTimeBudget } from "./sessionDensity";

const PHASE_ORDER: Record<StarterExerciseSlot["phase"], number> = {
  prep: 0,
  strength: 1,
  conditioning: 2,
  recovery: 3,
};

const PHASE_INTENT: Record<StarterExerciseSlot["phase"], TrainingIntent> = {
  prep: "restore_recovery",
  strength: "develop_lower_force",
  conditioning: "develop_capacity",
  recovery: "restore_recovery",
};

const PHASE_CATEGORY: Record<StarterExerciseSlot["phase"], ExerciseCategory> = {
  prep: "warmup",
  strength: "strength",
  conditioning: "conditioning",
  recovery: "mobility",
};

const PHASE_QUALITIES: Record<StarterExerciseSlot["phase"], AthleticQuality[]> = {
  prep: ["mobility", "stability"],
  strength: ["strength", "stability"],
  conditioning: ["endurance", "work_capacity"],
  recovery: ["mobility", "longevity"],
};

function buildRequirement(
  slot: StarterExerciseSlot,
  exercise: Exercise,
  athlete: Athlete
): MovementRequirement {
  const treeCap = foundationWeekTreeLevelCap(athlete.trainingAge);

  return {
    id: `foundation-${slot.exerciseId}`,
    pattern: exercise.movementPattern,
    qualities: PHASE_QUALITIES[slot.phase],
    intent: PHASE_INTENT[slot.phase],
    priority: "required",
    maxProgressionLevel: treeCap,
    componentKind: slot.phase,
    rationale: slot.rationale,
  };
}

function athleteHasEquipment(exercise: Exercise, athlete: Athlete): boolean {
  if (exercise.equipment.length === 0 || exercise.equipment.includes("none")) {
    return true;
  }
  if (exercise.equipment.includes("bodyweight")) return true;
  return exercise.equipment.some((item) => athlete.equipmentAccess.includes(item));
}

export type FoundationWeekSessionInput = {
  athlete: Athlete;
  state: AthleteState;
  mission: TrainingObjective;
  onboarding: AthleteOnboardingSnapshot;
  sessionsCompleted: number;
  readinessOverride?: ReturnType<typeof calculateReadiness>;
  blueprintId: BlueprintId;
  exercisePerformance?: Record<string, ExercisePerformanceRecord>;
};

export type FoundationWeekSessionOutput = {
  session: TrainingSession;
  reasons: string[];
  usedFoundationPath: boolean;
};

export function buildFoundationWeekSession(
  input: FoundationWeekSessionInput
): FoundationWeekSessionOutput | null {
  const { onboarding, sessionsCompleted, athlete, state, mission, blueprintId } =
    input;

  if (!shouldUseFoundationWeek(onboarding, sessionsCompleted)) {
    return null;
  }

  const foundationDay = sessionsCompleted + 1;
  const daySlots = onboarding.starterProgram.slots
    .filter((slot) => slot.day === foundationDay)
    .sort((a, b) => PHASE_ORDER[a.phase] - PHASE_ORDER[b.phase]);

  if (daySlots.length === 0) return null;

  const readiness = input.readinessOverride ?? calculateReadiness(state);
  const reasons: string[] = [
    `Foundation Week active — Day ${foundationDay} of ${onboarding.starterProgram.totalSessions}.`,
    onboarding.starterProgram.title,
  ];

  const lookup = listedExerciseLookup(athlete, state, readiness, true);
  const slots: PrescriptionSlot[] = [];
  const phases = new Map<string, SessionPhase>();

  for (const slot of daySlots) {
    const planned = findExerciseById(slot.exerciseId);
    if (!planned) {
      reasons.push(`Skipped missing exercise: ${slot.exerciseId}.`);
      continue;
    }
    let exercise = lookup(planned.id);
    let selectionReason = `Foundation Week · ${slot.phase}: ${slot.rationale}`;
    const observedIssues = input.exercisePerformance?.[planned.id]?.lastMovementIssues ?? [];
    if (!exercise || observedIssues.length > 0) {
      const cause = observedIssues.length > 0 ? "previous movement-quality issues" : athleteHasEquipment(planned, athlete)
        ? "today's pain or difficulty limits" : "unavailable equipment";
      const graph = resolveExercise(planned).graph;
      const direct = [...new Set([...planned.regressionOptions, ...graph.regressionOptions])];
      // A linked regression may itself be unsuitable (e.g. its recorded joint
      // stress is higher). Inspect one further documented regression rung
      // before giving up, without relaxing the original safety ceiling.
      const further = direct.flatMap(id => {
        const candidate = findExerciseById(id);
        return candidate && candidate.movementPattern === planned.movementPattern &&
          candidate.category === planned.category ? candidate.regressionOptions : [];
      });
      const replacements = [...new Set([...direct, ...further, ...planned.alternatives, ...graph.alternatives])].filter(id => id !== planned.id);
      const controlledRepeat = exercise;
      exercise = replacements.map(lookup).find(candidate => candidate &&
        candidate.movementPattern === planned.movementPattern && candidate.category === planned.category &&
        candidate.intents.some(intent => planned.intents.includes(intent)) &&
        resolveExercise(candidate).graph.difficulty <= graph.difficulty && noAdditionalJointStress(candidate, planned) && !phases.has(candidate.id) &&
        !daySlots.some(other => other.exerciseId === candidate.id));
      if (!exercise && observedIssues.length > 0 && !observedIssues.includes("pain_free") && controlledRepeat) {
        exercise = controlledRepeat;
        selectionReason = `Repeat ${planned.name} with reduced difficulty of execution and controlled technique due to ${cause}.`;
        reasons.push(selectionReason);
      } else if (!exercise) {
        reasons.push(`Skipped ${planned.name} due to ${cause}.`);
        continue;
      }
      if (exercise.id !== planned.id) {
        selectionReason = `Replaced ${planned.name} with ${exercise.name} due to ${cause}, keeping the ${planned.movementPattern} pattern.`;
        reasons.push(selectionReason);
      }
    }
    const phase = slot.phase === "prep"
      ? (exercise.movementPattern === "locomotion" ? "raise" : "activate")
      : slot.phase === "strength" ? "train" : slot.phase;
    phases.set(exercise.id, phase);
    slots.push({
      exercise,
      requirement: buildRequirement(slot, exercise, athlete),
      selectionReason,
    });
  }

  if (slots.length === 0) return null;

  const prescribed = prescribeSession({
    blueprintId,
    athlete,
    state,
    readiness,
    mission,
    slots,
    exercisePerformance: input.exercisePerformance,
  });

  reasons.push(...prescribed.prescriptionReasons);

  const activation = buildPainActivationBlock({ state, athlete, readiness });
  reasons.push(...activation.reasons);

  const assembled = assembleFoundationSessionExercises({
    exercises: prescribed.exercises.map(entry => ({
      ...entry,
      foundationSlot: true,
      sessionPhase: phases.get(entry.exercise.id),
    })),
    athlete,
    state,
    readiness,
    mission,
    painActivation: activation.exercises,
  });

  let exercises = enrichSessionExercises(assembled.exercises, {
    foundationSlots: new Set(phases.keys()),
  });
  reasons.push(...assembled.reasons);

  const fitted = fitSessionToTimeBudget(exercises, state.availableMinutes);
  exercises = fitted.exercises;
  reasons.push(...fitted.reasons);
  const duration = estimateSessionMinutes(exercises);

  return {
    usedFoundationPath: true,
    reasons,
    session: {
      id: `foundation-week-${foundationDay}`,
      week: 1,
      day: foundationDay,
      title: `Foundation Week · Day ${foundationDay}`,
      mission: `Your first-week path — ${mission.name} with gold-standard exercises.`,
      duration,
      focus: ["foundation-week", "gold-standard", mission.name],
      exercises,
      sessionIntro: assembled.sessionIntro,
      prepFocus: assembled.prepFocus,
      sessionNarrative: assembled.sessionNarrative,
    },
  };
}
