export type ObjectiveIntent =
  | "develop_force"
  | "develop_power"
  | "build_muscle"
  | "develop_capacity"
  | "improve_skill"
  | "improve_mobility"
  | "restore_recovery";

export type ObjectiveStatus =
  | "pending"
  | "completed"
  | "deferred"
  | "dropped";

export type TrainingObjective = {
  id: string;
  name: string;
  intent: ObjectiveIntent;

  priority: number; // 1-100
  urgency: number; // 1-100

  fatigueCost: number; // 1-100
  recoveryCost: number; // 1-100

  canMerge: boolean;
  canSplit: boolean;
  canCarryForward: boolean;

  status: ObjectiveStatus;
};