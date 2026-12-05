import { EXERCISES, EXERCISE_LIST } from "./exercises";

export { EXERCISES };

const exercisesById = new Map(EXERCISE_LIST.map(exercise => [exercise.id, exercise]));

export function findExerciseById(id: string) {
  return exercisesById.get(id) ?? (Object.prototype.hasOwnProperty.call(EXERCISES, id) ? EXERCISES[id] : undefined);
}
