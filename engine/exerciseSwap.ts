import { EXERCISES } from "../data/exerciseLibrary";
import type { Athlete } from "../types/athlete";
import type { Equipment, Exercise } from "../types/exercise";
import type { TrainingIntent } from "../types/intent";
import type { AthleteState } from "../types/state";
import { resolveExercise } from "./exerciseGraph";
import { findExercises, type ExerciseSearchCriteria } from "./exerciseSearch";
import { painContraindications } from "./painAdaptation";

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
  learningProfile?: AthleteLearningProfile;
};

function hasEquipment(exercise: Exercise, available: Equipment[]): boolean {
  if (exercise.equipment.includes("bodyweight")) return true;
  if (exercise.equipment.includes("none")) return true;
  return exercise.equipment.some((item) => available.includes(item));
}

function injuryContraindications(
  athlete: Athlete
): ExerciseSearchCriteria["excludeContraindications"] {
  return athlete.injuries
    .filter((injury) => injury.severity >= 6)
    .map((injury) =>
      injury.area === "lower_back" ? "lower_back" : injury.area
    ) as ExerciseSearchCriteria["excludeContraindications"];
}

function isBlocked(
  exercise: Exercise,
  athlete: Athlete,
  state: AthleteState
): boolean {
  const blocked = new Set([
    ...painContraindications(state),
    ...(injuryContraindications(athlete) ?? []),
  ]);
  return exercise.contraindications.some((item) => blocked.has(item));
}

function uniqueIds(ids: string[]): string[] {
  return [...new Set(ids)];
}

function resolveListedExercises(
  ids: string[],
  input: SwapSearchInput
): Exercise[] {
  const exclude = new Set([
    input.currentExercise.id,
    ...(input.excludeIds ?? []),
    ...(input.learningProfile?.avoidedExercises ?? []),
  ]);

  return ids
    .map((id) => EXERCISES[id])
    .filter((exercise): exercise is Exercise => Boolean(exercise))
    .filter((exercise) => !exclude.has(exercise.id))
    .filter((exercise) => hasEquipment(exercise, input.athlete.equipmentAccess))
    .filter((exercise) => !isBlocked(exercise, input.athlete, input.state));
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
  const graph = resolveExercise(input.currentExercise).graph;
  const listed = resolveListedExercises(
    uniqueIds([
      ...input.currentExercise.progressionOptions,
      ...graph.progressionOptions,
    ]),
    input
  );

  const harder = listed
    .filter((exercise) => exercise.difficulty >= input.currentExercise.difficulty)
    .sort((a, b) => a.difficulty - b.difficulty);

  const pool = harder.length > 0 ? harder : listed;

  return pool.slice(0, 6).map((exercise) => ({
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
    uniqueIds([
      ...input.currentExercise.regressionOptions,
      ...graph.regressionOptions,
    ]),
    input
  );

  const easier = listed
    .filter((exercise) => exercise.difficulty <= input.currentExercise.difficulty)
    .sort((a, b) => b.difficulty - a.difficulty);

  const pool = easier.length > 0 ? easier : listed;

  return pool.slice(0, 6).map((exercise) => ({
    exercise,
    label: exercise.name,
    hint: `Easier variation · difficulty ${exercise.difficulty}`,
  }));
}

export function findDislikeSwapOptions(
  input: SwapSearchInput
): ExerciseSwapOption[] {
  const graph = resolveExercise(input.currentExercise).graph;
  const exclude = new Set([
    input.currentExercise.id,
    ...(input.excludeIds ?? []),
  ]);

  const linkedIds = [
    ...input.currentExercise.alternatives,
    ...graph.alternatives,
  ];

  const linked = resolveListedExercises(linkedIds, input);

  const searched = findExercises({
    intent: input.missionIntent,
    movementPattern: input.currentExercise.movementPattern,
    category: input.currentExercise.category,
    availableEquipment: input.athlete.equipmentAccess,
    excludeContraindications: [
      ...painContraindications(input.state),
      ...(injuryContraindications(input.athlete) ?? []),
    ],
  }).filter((exercise) => !exclude.has(exercise.id));

  const merged = new Map<string, Exercise>();
  for (const exercise of [...linked, ...searched]) {
    merged.set(exercise.id, exercise);
  }

  const ranked = [...merged.values()]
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
