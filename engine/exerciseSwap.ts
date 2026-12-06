import { listedExerciseLookup } from "./exerciseLimits";
import { calculateReadiness, type ReadinessReport } from "./readiness";
import type { Athlete } from "../types/athlete";
import type { Exercise } from "../types/exercise";
import type { TrainingIntent } from "../types/intent";
import type { AthleteState } from "../types/state";
import { resolveExercise } from "./exerciseGraph";
import type { JointStress } from "../types/exercise";
import { findExercises } from "./exerciseSearch";

export type ExerciseSwapKind = "progression" | "regression" | "dislike";

export type ExerciseSwapOption = {
  exercise: Exercise;
  label: string;
  hint: string;
};

import type { AthleteLearningProfile } from "../types/learning";

type SwapSearchInput = {
  currentExercise: Exercise;
  missionIntent: TrainingIntent;
  state: AthleteState;
  athlete: Athlete;
  excludeIds?: string[];
  lastWorkIncomplete?: boolean;
  lastFormBreakdown?: boolean;
  learningProfile?: AthleteLearningProfile;
  readiness?: ReadinessReport;
};

function resolveListedExercises(
  ids: string[],
  input: SwapSearchInput
): Exercise[] {
  const exclude = new Set([
    input.currentExercise.id,
    ...(input.excludeIds ?? []),
    ...(input.learningProfile?.avoidedExercises ?? []),
  ]);

  return [...new Set(ids)]
    .map(listedExerciseLookup(input.athlete, input.state, input.readiness))
    .filter((exercise): exercise is Exercise => Boolean(exercise))
    .filter((exercise) => !exclude.has(exercise.id))
    .filter(exercise => exercise.category === input.currentExercise.category && exercise.movementPattern === input.currentExercise.movementPattern)
    .filter(exercise => !["develop_capacity", "improve_mobility", "restore_recovery"].includes(input.missionIntent) ||
      (exercise.category !== "power" && !["sprint", "jump", "throw", "change_direction", "decelerate", "land"].includes(exercise.movementPattern)));
}

function noAdditionalJointStress(candidate: Exercise, current: Exercise): boolean {
  const stress = (value?: JointStress) => value === "high" ? 3 : value === "moderate" ? 2 : value === "low" ? 1 : 0;
  const from = resolveExercise(current).graph.jointStress;
  const to = resolveExercise(candidate).graph.jointStress;
  return (Object.keys(to) as Array<keyof typeof to>).every(joint => stress(to[joint]) <= stress(from[joint]));
}

function intentOverlapScore(
  candidate: Exercise,
  current: Exercise,
  missionIntent: TrainingIntent
): number {
  let score = 0;
  if (candidate.movementPattern === current.movementPattern) score += 4;
  if (candidate.category === current.category) score += 2;
  if (candidate.intents.includes(missionIntent)) score += 3;
  if (candidate.intents.some((intent) => current.intents.includes(intent))) {
    score += 2;
  }
  if (candidate.primaryGoal === current.primaryGoal) score += 1;
  return score;
}

export function findProgressionSwapOptions(
  input: SwapSearchInput
): ExerciseSwapOption[] {
  const readiness = input.readiness ?? calculateReadiness(input.state);
  if (input.lastWorkIncomplete || input.lastFormBreakdown || readiness.status !== "green" || readiness.deloadRequired || input.state.deloadRequested ||
      Object.values(input.state.pain).some(p => p.hasPain && p.severity >= 4)) return [];
  const graph = resolveExercise(input.currentExercise).graph;
  const listed = resolveListedExercises(
    [...input.currentExercise.progressionOptions, ...graph.progressionOptions],
    input
  );

  const harder = listed
    .filter((exercise) => exercise.difficulty === input.currentExercise.difficulty + 1)
    .filter(exercise => !(input.state.soreness > 7 && ["jump", "land"].includes(exercise.movementPattern)))
    .sort((a, b) => a.difficulty - b.difficulty);

  return harder.slice(0, 6).map((exercise) => ({
    exercise,
    label: exercise.name,
    hint: `Harder variation · difficulty ${exercise.difficulty}`,
  }));
}

export function findRegressionSwapOptions(
  input: SwapSearchInput
): ExerciseSwapOption[] {
  const graph = resolveExercise(input.currentExercise).graph;
  const listed = resolveListedExercises(
    [...input.currentExercise.regressionOptions, ...graph.regressionOptions],
    input
  );

  const easier = listed
    .filter(exercise => resolveExercise(exercise).graph.difficulty <= graph.difficulty && noAdditionalJointStress(exercise, input.currentExercise));

  return easier.slice(0, 6).map((exercise) => ({
    exercise,
    label: exercise.name,
    hint: `Easier variation · difficulty ${exercise.difficulty}`,
  }));
}

export function findDislikeSwapOptions(
  input: SwapSearchInput
): ExerciseSwapOption[] {
  const graph = resolveExercise(input.currentExercise).graph;
  const linkedIds = [
    ...input.currentExercise.alternatives,
    ...graph.alternatives,
  ];

  const searched = findExercises({
    intent: input.missionIntent,
    movementPattern: input.currentExercise.movementPattern,
    category: input.currentExercise.category,
  });
  const matches = resolveListedExercises([...linkedIds, ...searched.map(exercise => exercise.id)], input);

  const ranked = matches
    .filter(exercise => resolveExercise(exercise).graph.difficulty <= graph.difficulty && noAdditionalJointStress(exercise, input.currentExercise))
    .filter(exercise => exercise.intents.some(intent => input.currentExercise.intents.includes(intent)))
    .sort(
      (a, b) =>
        intentOverlapScore(b, input.currentExercise, input.missionIntent) -
        intentOverlapScore(a, input.currentExercise, input.missionIntent)
    )
    .slice(0, 8);

  return ranked.map((exercise) => ({
    exercise,
    label: exercise.name,
    hint: `Same ${exercise.movementPattern} intent · ${exercise.category}`,
  }));
}

export function swapSelectionReason(
  kind: ExerciseSwapKind,
  from: Exercise,
  to: Exercise
): string {
  switch (kind) {
    case "progression":
      return `Progressed from ${from.name} to ${to.name} — harder variation, same training intent.`;
    case "regression":
      return `Regressed from ${from.name} to ${to.name} — easier variation, same training intent.`;
    case "dislike":
      return `Swapped ${from.name} for ${to.name} — alternative that preserves today's movement intent.`;
  }
}
