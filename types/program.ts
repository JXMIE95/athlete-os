import type { TrainingSession } from "./session";

export type TrainingProgram = {
  id: string;
  name: string;
  goal: string;
  totalWeeks: number;
  currentWeek: number;
  sessions: TrainingSession[];
};