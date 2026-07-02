export type TrainingDebtReason =
  | "missed_session"
  | "missed_exercise"
  | "reduced_volume"
  | "carried_forward";

export type TrainingDebt = {
  id: string;

  objectiveId: string;

  amount: number;

  priority: number;

  createdWeek: number;

  reason: TrainingDebtReason;

  resolved: boolean;
};