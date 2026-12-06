import { findExerciseById } from "../data/exerciseLibrary";
import { SEVERE_PAIN_THRESHOLD } from "../data/painActivation";
import type { Athlete, TrainingAge } from "../types/athlete";
import type { Exercise, Contraindication, JointStress } from "../types/exercise";
import type { ExerciseGraphNode } from "../types/exerciseGraph";
import type { AthleteState } from "../types/state";
import { graphHasContraindication, graphJointStressOk, resolveExercise } from "./exerciseGraph";
import type { ExerciseSearchCriteria } from "./exerciseSearch";
import { foundationWeekTreeLevelCap } from "./movementTreeEngine";
import { calculateReadiness, type ReadinessReport } from "./readiness";

export const TRAINING_AGE_DIFFICULTY_CEILING: Record<TrainingAge, number> = {
  beginner: 3,
  intermediate: 4,
  advanced: 5,
};

/** Build joint stress and difficulty limits from check-in (shared with session builder). */
export function deriveExerciseSelectionLimits(
  athlete: Athlete,
  state: AthleteState,
  options?: { foundationWeekActive?: boolean; readinessOverride?: ReadinessReport }
): {
  maxJointStress: ExerciseSearchCriteria["maxJointStress"];
  maxDifficulty: number | undefined;
} {
  const maxJointStress: NonNullable<
    ExerciseSearchCriteria["maxJointStress"]
  > = {};

  function applyJointLimit(
    key: keyof NonNullable<ExerciseSearchCriteria["maxJointStress"]>,
    severity: number
  ): void {
    if (severity >= 7) maxJointStress[key] = "low";
    else if (severity >= 4) maxJointStress[key] = "moderate";
  }

  const pain = state.pain;
  applyJointLimit(
    "shoulder",
    Math.max(
      pain.shoulder.hasPain ? pain.shoulder.severity : 0,
      pain.upperBack.hasPain ? pain.upperBack.severity : 0
    )
  );
  applyJointLimit("hip", pain.hip.hasPain ? pain.hip.severity : 0);
  applyJointLimit(
    "lowerBack",
    pain.lowerBack.hasPain ? pain.lowerBack.severity : 0
  );
  applyJointLimit("knee", pain.knee.hasPain ? pain.knee.severity : 0);
  applyJointLimit("ankle", pain.ankle.hasPain ? pain.ankle.severity : 0);

  const readiness = options?.readinessOverride ?? calculateReadiness(state);
  if (readiness.score < 60) {
    maxJointStress.lowerBack ??= "moderate";
    maxJointStress.hip ??= "moderate";
  }

  let maxDifficulty: number | undefined;
  const trainingAgeCap = TRAINING_AGE_DIFFICULTY_CEILING[athlete.trainingAge];
  if (readiness.score < 50) maxDifficulty = Math.min(2, trainingAgeCap);
  else if (readiness.status !== "green" || readiness.deloadRequired || state.deloadRequested) maxDifficulty = Math.min(3, trainingAgeCap);
  else maxDifficulty = trainingAgeCap;

  if (options?.foundationWeekActive) {
    const treeCap = foundationWeekTreeLevelCap(athlete.trainingAge);
    maxDifficulty = Math.min(maxDifficulty ?? 5, treeCap);
  }

  return { maxJointStress, maxDifficulty };
}

export function painContraindications(state: AthleteState): Contraindication[] {
  const areas: Array<{
    key: keyof AthleteState["pain"];
    value: Contraindication;
  }> = [
    { key: "shoulder", value: "shoulder" },
    { key: "hip", value: "hip" },
    { key: "lowerBack", value: "lower_back" },
    { key: "knee", value: "knee" },
    { key: "ankle", value: "ankle" },
  ];

  return areas
    .filter(({ key }) => {
      const pain = state.pain[key];
      return pain.hasPain && pain.severity >= SEVERE_PAIN_THRESHOLD;
    })
    .map(({ value }) => value);
}

export function explosiveRestriction(
  exercise: Exercise, graph: ExerciseGraphNode, state: AthleteState, readiness: ReadinessReport
): string | undefined {
  // RULE: PW-005, PW-010, PW-016, PW-021.
  const pattern = exercise.movementPattern;
  const painAt = (area: keyof AthleteState["pain"]) =>
    state.pain[area].hasPain && state.pain[area].severity >= 4;
  if ((readiness.status === "red" || readiness.deloadRequired || state.deloadRequested) &&
      (graph.prescriptionCategory === "power" || ["sprint", "jump", "throw", "change_direction", "decelerate", "land"].includes(pattern))) {
    return "explosive work deferred for recovery";
  }
  if (["jump", "land", "sprint", "change_direction", "decelerate"].includes(pattern) && (painAt("knee") || painAt("ankle"))) {
    return "lower-limb pain limits impact work";
  }
  if (pattern === "throw" && painAt("shoulder")) {
    return "shoulder pain limits throwing";
  }
  return undefined;
}

/** Screen named exercises using the same check-in and injury limits as generated work. */
export function listedExerciseLookup(
  athlete: Athlete, state: AthleteState, readiness = calculateReadiness(state), foundationWeekActive = false
) {
  const limits = deriveExerciseSelectionLimits(athlete, state, { readinessOverride: readiness, foundationWeekActive });
  const excluded = [...painContraindications(state), ...athlete.injuries.filter(i => i.severity >= 6).map(i => i.area)];
  return (id: string): Exercise | undefined => {
    const exercise = findExerciseById(id);
    if (!exercise) return undefined;
    const graph = resolveExercise(exercise).graph;
    const available = graph.equipment.length === 0 || graph.equipment.some(item =>
      item === "bodyweight" || item === "none" || athlete.equipmentAccess.includes(item)
    );
    if (!available || graph.difficulty > (limits.maxDifficulty ?? 5)) return undefined;
    if (!graphJointStressOk(graph, limits.maxJointStress) || graphHasContraindication(graph, excluded)) return undefined;
    if (explosiveRestriction(exercise, graph, state, readiness)) return undefined;
    return exercise;
  };
}

/** A like-for-like alternative must not introduce a more stressful joint demand. */
export function noAdditionalJointStress(candidate: Exercise, current: Exercise): boolean {
  const stress = (value?: JointStress) => value === "high" ? 3 : value === "moderate" ? 2 : value === "low" ? 1 : 0;
  const from = resolveExercise(current).graph.jointStress;
  const to = resolveExercise(candidate).graph.jointStress;
  return (Object.keys(to) as Array<keyof typeof to>).every(joint => stress(to[joint]) <= stress(from[joint]));
}
