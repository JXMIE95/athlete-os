/**
 * Backward-compatible training debt shim.
 * Full debt snapshot API: import `calculateTrainingDebt` from `./trainingDebtEngine`.
 */
export {
  calculateMovementDebt,
  calculateQualityDebt,
  calculateObjectiveDebt,
  rankTrainingDebt,
  explainTrainingDebt,
  applyDebtToMissionPriority,
  applyDebtToMovementPriority,
  debtBoostForObjective,
  highestDebtObjective,
  getUnresolvedDebt,
  debtFillerPriorities,
} from "./trainingDebtEngine";

import type { TrainingObjective } from "../types/objectives";
import type { TrainingDebt } from "../types/trainingDebt";
import { calculateObjectiveDebt } from "./trainingDebtEngine";

/** Legacy Dashboard / progress helper — objective carry-forward debt list */
export function calculateTrainingDebt(
  objectives: TrainingObjective[],
  persistedDebt: TrainingDebt[] = []
): TrainingDebt[] {
  return calculateObjectiveDebt(objectives, persistedDebt);
}
