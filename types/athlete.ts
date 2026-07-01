export type Goal =
  | "lose_fat"
  | "build_muscle"
  | "athletic_performance"
  | "mobility"
  | "conditioning";

export type TrainingAge = "beginner" | "intermediate" | "advanced";

export type InjuryArea = "shoulder" | "hip" | "lower_back" | "knee" | "ankle";

export type Injury = {
  area: InjuryArea;
  severity: number; // 1-10
  notes?: string;
};

export type BaselineLift = {
  exerciseId: string;
  value: number;
  repMaxType: "1RM" | "3RM" | "5RM" | "8RM" | "max_reps";
};

export type Athlete = {
  id: string;
  name: string;
  age: number;
  heightCm: number;
  weightKg: number;
  trainingAge: TrainingAge;
  availableDays: 3 | 4 | 5;
  goals: Goal[];
  injuries: Injury[];
  baselineLifts: BaselineLift[];
};