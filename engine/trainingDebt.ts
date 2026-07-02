import type { TrainingDebt } from "../types/trainingDebt";
import type { TrainingObjective } from "../types/objectives";

export function calculateTrainingDebt(
  objectives: TrainingObjective[]
): TrainingDebt[] {
  return objectives
    .filter((objective) => objective.status !== "completed")
    .map((objective) => ({
      id: `debt-${objective.id}`,
      objectiveId: objective.id,
      amount: objective.priority,
      priority: objective.priority,
      createdWeek: 1,
      reason: "carried_forward",
      resolved: false,
    }));
}