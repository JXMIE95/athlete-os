import type { Exercise } from "./exercise";

export type TrainingSession = {
  id: string;
  week: number;
  day: number;
  title: string;
  mission: string;
  duration: number;
  focus: string[];
  exercises: Exercise[];
};