export type ExerciseCategory =
  | "warmup"
  | "skill"
  | "power"
  | "strength"
  | "accessory"
  | "conditioning"
  | "mobility";

export type Exercise = {
  id: string;
  name: string;
  category: ExerciseCategory;
  sets?: number;
  reps?: string;
  duration?: string;
  tempo?: string;
  rest?: string;
  targetWeight?: number;
  notes?: string;
};