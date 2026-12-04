import { EXERCISES } from "../data/exerciseLibrary";
import type { Athlete } from "../types/athlete";
import type { AthleteOnboardingSnapshot } from "../types/athleteProgress";
import type { Exercise, ExerciseCategory } from "../types/exercise";
import type { TrainingIntent } from "../types/intent";
import type { AthleticQuality, BlueprintId, MovementRequirement } from "../types/movement";
import type { TrainingObjective } from "../types/objectives";
import type { PrescriptionSlot } from "../types/prescription";
import type { SessionExercise } from "../types/sessionExercise";
import type { AthleteState } from "../types/state";
import type { ExercisePerformanceRecord } from "../types/sessionResult";
import type { StarterExerciseSlot } from "../types/onboarding";
import type { TrainingSession } from "../types/session";
import { calculateReadiness } from "./readiness";
import { prescribeSession } from "./prescriptionEngine";
import { enrichSessionExercises } from "./sessionCoaching";
import { assembleFoundationSessionExercises } from "./sessionAssembly";
import { buildPainActivationBlock, painContraindications } from "./painAdaptation";
import { deriveExerciseSelectionLimits } from "./exerciseSelector";
import { findExercises } from "./exerciseSearch";
import type { Contraindication } from "../types/exercise";
import { foundationWeekTreeLevelCap } from "./movementTreeEngine";
import { estimateSessionMinutes } from "./sessionDensity";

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

export function shouldUseFoundationWeek(
  onboarding: AthleteOnboardingSnapshot | undefined,
  sessionsCompleted: number
): boolean {
  if (!onboarding?.foundationWeekActive) return false;
  return sessionsCompleted < onboarding.starterProgram.totalSessions;
}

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

  const limits = deriveExerciseSelectionLimits(athlete, state, { foundationWeekActive: true, readinessOverride: readiness });
  const safeIds = new Set(findExercises({
    ...limits,
    excludeContraindications: [...painContraindications(state), ...athlete.injuries.filter(i => i.severity >= 6).map(i => i.area as Contraindication)],
  }).map(exercise => exercise.id));
  const slots: PrescriptionSlot[] = [];
  const foundationIds = new Set<string>();

  for (const slot of daySlots) {
    const exercise = EXERCISES[slot.exerciseId];
    if (!exercise) {
      reasons.push(`Skipped missing exercise: ${slot.exerciseId}.`);
      continue;
    }
    if (!athleteHasEquipment(exercise, athlete)) {
      reasons.push(`Skipped ${exercise.name} — equipment unavailable.`);
      continue;
    }

    if (!safeIds.has(exercise.id)) {
      reasons.push(`Skipped ${exercise.name} — current safety or difficulty limits.`);
      continue;
    }
    foundationIds.add(exercise.id);
    slots.push({
      exercise,
      requirement: buildRequirement(slot, exercise, athlete),
      selectionReason: `Foundation Week · ${slot.phase}: ${slot.rationale}`,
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

  const activation = buildPainActivationBlock({ state, athlete });
  reasons.push(...activation.reasons);

  const assembled = assembleFoundationSessionExercises({
    exercises: prescribed.exercises,
    athlete,
    state,
    readiness,
    mission,
    painActivation: activation.exercises,
  });

  const exercises = enrichSessionExercises(assembled.exercises, {
    foundationSlots: foundationIds,
  });
  reasons.push(...assembled.reasons);

  const duration = Math.min(
    state.availableMinutes,
    estimateSessionMinutes(exercises)
  );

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
