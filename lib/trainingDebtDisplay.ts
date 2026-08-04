import type { TrainingObjective } from "../types/objectives";
import type { TrainingDebt, TrainingDebtReason } from "../types/trainingDebt";

const REASON_LABELS: Record<TrainingDebtReason, string> = {
  missed_session: "Missed session",
  missed_exercise: "Incomplete work",
  reduced_volume: "Volume below target",
  carried_forward: "Carried forward",
  skipped_slot: "Skipped training slot",
  readiness_modified: "Readiness limited output",
  pain_modified: "Pain limited output",
  staleness: "Pattern under-served",
  under_served: "Quality under-served",
};

export function debtReasonLabel(reason: TrainingDebtReason): string {
  return REASON_LABELS[reason] ?? reason.replace(/_/g, " ");
}

export function debtCoachMessage(
  debt: TrainingDebt,
  objective?: TrainingObjective,
  scheduledDay?: string
): string {
  const name = objective?.name ?? debt.objectiveId;

  switch (debt.reason) {
    case "missed_exercise":
      return `Incomplete ${name} — the coach will rebuild this mission soon.`;
    case "reduced_volume":
      return `${name} volume was short — we'll add work back when you're ready.`;
    case "carried_forward":
      return `${name} rolled from last week — still on the priority list.`;
    case "missed_session":
      return `Missed ${name} — we'll slot it back into your week.`;
    default:
      if (scheduledDay) {
        return `${name} is queued — likely ${scheduledDay} if readiness allows.`;
      }
      return `${name} needs attention — priority ${debt.priority}.`;
  }
}

export function debtUrgencyLabel(amount: number): string {
  if (amount >= 40) return "High";
  if (amount >= 25) return "Medium";
  return "Low";
}
