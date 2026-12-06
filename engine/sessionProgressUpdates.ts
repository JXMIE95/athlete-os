import type { TrainingObjective } from "../types/objectives";
import type { TrainingDebt } from "../types/trainingDebt";
import type {
  CompletedSessionResult,
  ExercisePerformanceRecord,
  SessionResultSummary,
} from "../types/sessionResult";
import type { TrainingSession } from "../types/session";
import type { SessionSetLogs } from "../types/setLog";
import { getSetCount, isPreparationExercise, hasMovementBreakdown, observedMovementIssues, setCompletionFraction, timedTargetMinutes, validReportedDuration, prescribedRestMinutes, estimatePrescriptionMinutes } from "../lib/sessionSets";

export function summarizeSession(
  session: TrainingSession,
  setLogs: SessionSetLogs
): SessionResultSummary {
  let totalSets = 0;
  let completedSets = 0;
  let missedSets = 0;
  let deliveredSetEquivalents = 0;
  const rpeValues: number[] = [];

  for (const sessionExercise of session.exercises) {
    const expected = getSetCount(sessionExercise.prescription);
    totalSets += expected;

    const logs = [...new Map((setLogs[sessionExercise.id] ?? [])
      .filter(log => Number.isInteger(log.setNumber) && log.setNumber >= 1 && log.setNumber <= expected)
      .map(log => [log.setNumber, log])).values()];
    const unlogged = Math.max(0, expected - logs.length);
    missedSets += unlogged;

    for (const log of logs) {
      deliveredSetEquivalents += setCompletionFraction(log, sessionExercise.prescription);
      if (log.quality === "missed") {
        missedSets += 1;
      } else {
        completedSets += 1;
      }

      if (log.quality !== "missed" && log.actualRPE !== undefined && Number.isFinite(log.actualRPE) && log.actualRPE >= 0 && log.actualRPE <= 10) {
        rpeValues.push(log.actualRPE);
      }
    }
  }

  return {
    totalSets,
    completedSets,
    missedSets,
    completionRate: totalSets > 0 ? deliveredSetEquivalents / totalSets : 0,
    averageRPE:
      rpeValues.length > 0
        ? Math.round(
            (rpeValues.reduce((sum, value) => sum + value, 0) / rpeValues.length) *
              10
          ) / 10
        : undefined,
  };
}

/**
 * Estimate delivered session minutes from the completed portion of each block.
 * Prefer athlete-reported timed work where present, otherwise estimate from
 * prescription. Between-set rest remains estimated, not measured elapsed time.
 */
export function summarizeDeliveredWork(session: TrainingSession, setLogs: SessionSetLogs): {
  estimatedCompletedMinutes: number; timeWeightedRPE: number | undefined;
} {
  let minutes = 0;
  let weightedEffort = 0;
  for (const entry of session.exercises) {
    const expected = getSetCount(entry.prescription);
    const estimated = entry.prescription.estimatedMinutes;
    const blockMinutes = estimated !== undefined && Number.isFinite(estimated) && estimated > 0 ? estimated : estimatePrescriptionMinutes(entry.prescription);
    const logs = [...new Map((setLogs[entry.id] ?? [])
      .filter(log => Number.isInteger(log.setNumber) && log.setNumber >= 1 && log.setNumber <= expected)
      .map(log => [log.setNumber, log])).values()].filter(log => log.quality !== "missed");
    const perSet = blockMinutes / expected;
    for (const log of logs) {
      const reported = log.actualRPE;
      const target = entry.prescription.targetRPE;
      const effort = reported !== undefined && Number.isFinite(reported) && reported >= 0 && reported <= 10
        ? reported : target !== undefined && Number.isFinite(target) && target >= 0 && target <= 10
        ? target : isPreparationExercise(entry) ? 3 : 6;
      const actualDuration = timedTargetMinutes(entry.prescription) !== undefined ? validReportedDuration(log) : undefined;
      const deliveredMinutes = actualDuration === undefined ? perSet * setCompletionFraction(log, entry.prescription) :
        actualDuration + Math.max(0, expected - 1) / expected * prescribedRestMinutes(entry.prescription.rest);
      minutes += deliveredMinutes;
      weightedEffort += deliveredMinutes * effort;
    }
  }
  return { estimatedCompletedMinutes: minutes, timeWeightedRPE: minutes > 0 ? weightedEffort / minutes : undefined };
}

/** A completed warm-up is not evidence that the mission itself was completed. */
export function summarizeMissionWork(session: TrainingSession, setLogs: SessionSetLogs): SessionResultSummary {
  const working = session.exercises.filter(entry => !isPreparationExercise(entry) && entry.slotPriority !== "filler");
  const summary = summarizeSession({ ...session, exercises: working }, setLogs);
  const primary = working.filter(entry => entry.slotPriority === "primary");
  if (!primary.length) return summary; // Older saved sessions lack role tags.
  const primarySummary = summarizeSession({ ...session, exercises: primary }, setLogs);
  return { ...summary, completionRate: Math.min(summary.completionRate, primarySummary.completionRate) };
}

export function missionCompletionRate(result: CompletedSessionResult): number {
  if (result.missionSummary) return result.missionSummary.completionRate;
  // Existing saved workouts remain readable; recalculate where preparation
  // was included in the legacy overall completion count.
  return result.session.exercises.some(isPreparationExercise)
    ? summarizeMissionWork(result.session, result.setLogs).completionRate
    : result.summary.completionRate;
}

export function updateExercisePerformanceFromSession(
  performance: Record<string, ExercisePerformanceRecord>,
  session: TrainingSession,
  setLogs: SessionSetLogs,
  completedAt: string
): Record<string, ExercisePerformanceRecord> {
  const next = { ...performance };

  for (const sessionExercise of session.exercises) {
    if (isPreparationExercise(sessionExercise)) continue;
    const expected = getSetCount(sessionExercise.prescription);
    const loggedSets = [...new Map((setLogs[sessionExercise.id] ?? [])
      .filter(log => Number.isInteger(log.setNumber) && log.setNumber >= 1 && log.setNumber <= expected)
      .map(log => [log.setNumber, log])).values()];
    const logs = loggedSets.filter(log => log.quality !== "missed").sort((a,b) => a.setNumber - b.setNumber);
    const movementIssues = observedMovementIssues(loggedSets);
    const formBreakdown = hasMovementBreakdown(loggedSets);
    const incomplete = logs.reduce((sum, log) => sum + setCompletionFraction(log, sessionExercise.prescription), 0) < expected;

    if (logs.length === 0) {
      const id = sessionExercise.exercise.id;
      if (next[id] || formBreakdown) {
        next[id] = {
          ...next[id], exerciseId: id, sessionCount: next[id]?.sessionCount ?? 0,
          lastWorkIncomplete: true, lastRPE: undefined, lastTargetRPE: undefined,
          lastFormBreakdown: formBreakdown || next[id]?.lastFormBreakdown,
          lastMovementIssues: movementIssues.length ? movementIssues : next[id]?.lastMovementIssues,
          lastCompletedAt: completedAt,
          consecutiveUnderTarget: 0, consecutiveOverTarget: 0,
        };
      }
      continue;
    }

    const lastSet = logs[logs.length - 1];
    const exerciseId = sessionExercise.exercise.id;
    const existing = next[exerciseId];

    const target = lastSet.targetRPE ?? sessionExercise.prescription.targetRPE;
    const actual = lastSet.actualRPE;
    const validWeight = lastSet.actualWeight !== undefined && Number.isFinite(lastSet.actualWeight) && lastSet.actualWeight >= 0;
    const validRpe = actual !== undefined && Number.isFinite(actual) && actual >= 0 && actual <= 10;
    const validEvidence = !session.isDeloadSession && !session.isRecoverySession && logs.length >= expected * 0.7 && target !== undefined && Number.isFinite(target) && target >= 0 && target <= 10 && actual !== undefined &&
      Number.isFinite(actual) && actual >= 0 && actual <= 10;
    next[exerciseId] = {
      exerciseId,
      lastWorkIncomplete: incomplete,
      lastFormBreakdown: formBreakdown || (incomplete && Boolean(existing?.lastFormBreakdown)),
      lastMovementIssues: movementIssues.length ? movementIssues : incomplete ? existing?.lastMovementIssues : undefined,
      lastWeight: validWeight ? lastSet.actualWeight : existing?.lastWeight,
      lastReps: lastSet.actualReps,
      lastPrescription: {
        sets: sessionExercise.prescription.sets, reps: sessionExercise.prescription.reps,
        tempo: sessionExercise.prescription.tempo, duration: sessionExercise.prescription.duration,
        rest: sessionExercise.prescription.rest, targetRPE: sessionExercise.prescription.targetRPE,
      },
      lastTargetRPE: validWeight && validRpe && (!session.isDeloadSession || (target !== undefined && actual! >= target + 1)) ? target : undefined,
      lastRPE: validWeight && validRpe && (!session.isDeloadSession || (target !== undefined && actual! >= target + 1)) ? actual : undefined,
      lastCompletedAt: completedAt,
      sessionCount: (existing?.sessionCount ?? 0) + 1,
      consecutiveUnderTarget: !incomplete && !formBreakdown && validEvidence && actual! <= target! - 1 ? (existing?.consecutiveUnderTarget ?? 0) + 1 : 0,
      consecutiveOverTarget: validEvidence && actual! >= target! + 1 ? (existing?.consecutiveOverTarget ?? 0) + 1 : 0,
    };
  }

  return next;
}

export function updateObjectivesAfterSession(
  objectives: TrainingObjective[],
  objectiveId: string,
  summary: SessionResultSummary
): { objectives: TrainingObjective[]; statusMessage: string } {
  if (objectiveId === "recovery-movement") {
    return {
      objectives,
      statusMessage:
        "Recovery movement logged — weekly missions unchanged.",
    };
  }

  const objective = objectives.find((item) => item.id === objectiveId);

  if (!objective) {
    return {
      objectives,
      statusMessage: "Session logged, but the linked objective could not be found.",
    };
  }

  const missedRate =
    summary.totalSets > 0 ? summary.missedSets / summary.totalSets : 1;

  if (summary.completionRate >= 0.7 && missedRate < 0.35) {
    return {
      objectives: objectives.map((item) =>
        item.id === objectiveId ? { ...item, status: "completed" } : item
      ),
      statusMessage: `${objective.name} marked complete — solid session.`,
    };
  }

  if (summary.completionRate >= 0.4) {
    return {
      objectives: objectives.map((item) =>
        item.id === objectiveId ? { ...item, status: "pending" } : item
      ),
      statusMessage: `${objective.name} stays active — volume was below target today.`,
    };
  }

  return {
    objectives: objectives.map((item) =>
      item.id === objectiveId ? { ...item, status: "deferred" } : item
    ),
    statusMessage: `${objective.name} deferred — we'll rebuild this mission when you're ready.`,
  };
}

function addTrainingDebt(
  debt: TrainingDebt[],
  params: {
    objectiveId: string;
    amount: number;
    priority: number;
    reason: TrainingDebt["reason"];
    createdWeek?: number;
  }
): TrainingDebt[] {
  const existing = debt.find(entry => !entry.resolved && entry.objectiveId === params.objectiveId && entry.reason === params.reason);
  if (existing) return debt.map(entry => entry.id === existing.id ? { ...entry, amount: Math.min(100, entry.amount + params.amount), priority: Math.max(entry.priority, params.priority) } : entry);
  return [
    ...debt,
    {
      id: `debt-${params.objectiveId}-${Date.now()}`,
      objectiveId: params.objectiveId,
      amount: params.amount,
      priority: params.priority,
      createdWeek: params.createdWeek ?? 1,
      reason: params.reason,
      resolved: false,
    },
  ];
}

export function updateTrainingDebtAfterSession(
  trainingDebt: TrainingDebt[],
  objectives: TrainingObjective[],
  objectiveId: string,
  summary: SessionResultSummary
): TrainingDebt[] {
  if (objectiveId === "recovery-movement") {
    return trainingDebt;
  }

  if (
    summary.completionRate >= 0.7 &&
    summary.missedSets / Math.max(summary.totalSets, 1) < 0.35
  ) {
    return trainingDebt.map((entry) =>
      entry.objectiveId === objectiveId && !entry.resolved
        ? { ...entry, resolved: true }
        : entry
    );
  }

  if (summary.completionRate >= 0.4) {
    const objective = objectives.find((item) => item.id === objectiveId);
    if (!objective) return trainingDebt;
    const gap = Math.round((1 - summary.completionRate) * objective.priority);
    return addTrainingDebt(trainingDebt, {
      objectiveId,
      amount: Math.max(15, gap),
      priority: objective.priority,
      reason: "reduced_volume",
    });
  }

  const objective = objectives.find((item) => item.id === objectiveId);
  if (!objective) return trainingDebt;

  return addTrainingDebt(trainingDebt, {
    objectiveId,
    amount: Math.max(25, Math.round(objective.priority * 0.6)),
    priority: objective.priority,
    reason: "missed_exercise",
  });
}
