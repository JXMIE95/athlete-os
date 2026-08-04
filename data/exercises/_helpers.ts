import type { Exercise } from "../../types/exercise";
import type { TrainingIntent } from "../../types/intent";

export type ExerciseDefinition = Exercise & { key: string };

type ExInput = {
  key: string;
  id: string;
  name: string;
  category: Exercise["category"];
  movementPattern: Exercise["movementPattern"];
  equipment: Exercise["equipment"];
  primaryGoal: Exercise["primaryGoal"];
  intents: TrainingIntent[];
  difficulty: number;
  fatigueScore: number;
  recoveryScore: number;
  primaryMuscles: Exercise["primaryMuscles"];
  secondaryMuscles: Exercise["secondaryMuscles"];
  contraindications: Exercise["contraindications"];
  coachingCues: [string, string, string];
  alternatives: string[];
  progressionOptions: string[];
  regressionOptions: string[];
  jointStress: Exercise["jointStress"];
};

export function ex(input: ExInput): ExerciseDefinition {
  return input;
}

export function defineExercises(definitions: ExerciseDefinition[]): Exercise[] {
  return definitions.map(({ key: _key, ...exercise }) => exercise);
}

export function exercisesToRecord(
  definitions: ExerciseDefinition[]
): Record<string, Exercise> {
  const record: Record<string, Exercise> = {};
  for (const { key, ...exercise } of definitions) {
    record[key] = exercise;
  }
  return record;
}

export function mergeExerciseRecords(
  ...records: Record<string, Exercise>[]
): Record<string, Exercise> {
  return Object.assign({}, ...records);
}
