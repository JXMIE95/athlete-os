import type { CompletedSessionResult } from "../types/sessionResult";
import type { TrainingSession } from "../types/session";
import type { SessionSetLogs } from "../types/setLog";
import { processCompletedSession } from "./adaptationEngine";
import { processLearning } from "./learningEngine";
import type { AdaptationSessionInput } from "../types/adaptation";
import type { BlueprintId } from "../types/movement";
import type { Athlete } from "../types/athlete";
import type { AthleteState } from "../types/state";
import type { AthleteProgress } from "../types/athleteProgress";
import {
  summarizeSession,
  summarizeMissionWork,
  updateExercisePerformanceFromSession,
  updateObjectivesAfterSession,
  updateTrainingDebtAfterSession,
} from "./sessionProgressUpdates";
import { calculateReadiness } from "./readiness";
import { graduateFoundationWeek } from "./foundationWeekProgress";

export type SessionCompletionOutcome = {
  progress: AthleteProgress;
  messages: string[];
};

export {
  summarizeSession,
  updateExercisePerformanceFromSession,
  updateObjectivesAfterSession,
  updateTrainingDebtAfterSession,
} from "./sessionProgressUpdates";

export { processLearning } from "./learningEngine";

export function processSessionCompletion(
  progress: AthleteProgress,
  result: CompletedSessionResult,
  options?: {
    athlete?: Athlete;
    state?: AthleteState;
    blueprintId?: BlueprintId;
  }
): SessionCompletionOutcome {
  // A retry of an already saved result must never create another exposure,
  // learning update or debt adjustment (including guest/local-only sessions).
  if (progress.sessionHistory.some(entry => entry.id === result.id)) {
    return { progress, messages: ["Session already saved."] };
  }
  const athlete = options?.athlete;
  const state = options?.state;
  const blueprintId =
    options?.blueprintId ?? progress.adaptation?.blueprintId ?? "strength";

  if (athlete && state) {
    result = { ...result, readinessStatus: result.readinessStatus ?? calculateReadiness(state).status };
    const adaptationInput: AdaptationSessionInput = {
      athlete,
      state,
      progress,
      result,
      blueprintId,
    };
    const adaptationOutcome = processCompletedSession(adaptationInput);

    const learningOutcome = processLearning({
      athlete,
      state,
      progress: adaptationOutcome.progress,
      result,
      blueprintId,
      adaptation: adaptationOutcome.adaptation,
      exerciseOutcomes: adaptationOutcome.calculation.exerciseOutcomes,
    });

    return {
      progress: graduateFoundationWeek({
        ...adaptationOutcome.progress,
        learning: learningOutcome.profile,
      }),
      messages: [...adaptationOutcome.messages, ...learningOutcome.messages],
    };
  }

  const summary = summarizeMissionWork(result.session, result.setLogs);
  const objectivesUpdate = updateObjectivesAfterSession(
    progress.objectives,
    result.objectiveId,
    summary
  );

  const trainingDebt = updateTrainingDebtAfterSession(
    progress.trainingDebt,
    progress.objectives,
    result.objectiveId,
    summary
  );

  const messages: string[] = [objectivesUpdate.statusMessage];

  if (result.objectiveId !== "recovery-movement" && progress.objectives.some(o => o.id === result.objectiveId)) {
    if (summary.completionRate >= 0.7 && summary.missedSets / Math.max(summary.totalSets, 1) < 0.35) {
      if (progress.trainingDebt.some(d => !d.resolved && d.objectiveId === result.objectiveId)) {
        messages.push("Training debt for this objective was cleared.");
      }
    } else if (summary.completionRate >= 0.4) {
      messages.push("Reduced volume added to training debt — we'll prioritise this soon.");
    } else {
      messages.push("Incomplete work added to training debt.");
    }
  }

  if (summary.averageRPE !== undefined && summary.averageRPE >= 8.5) {
    messages.push(
      `Average RPE was ${summary.averageRPE} — we'll manage load carefully next session.`
    );
  }

  const exercisePerformance = updateExercisePerformanceFromSession(
    progress.exercisePerformance,
    result.session,
    result.setLogs,
    result.completedAt
  );

  return {
    progress: graduateFoundationWeek({
      ...progress,
      objectives: objectivesUpdate.objectives,
      trainingDebt,
      sessionHistory: [{ ...result, missionSummary: summary }, ...progress.sessionHistory].slice(0, 50),
      exercisePerformance,
      adaptation: progress.adaptation,
      learning: progress.learning,
      onboarding: progress.onboarding,
    }),
    messages,
  };
}

export function buildCompletedSessionResult({
  session,
  objectiveId,
  objectiveName,
  setLogs,
}: {
  session: TrainingSession;
  objectiveId: string;
  objectiveName: string;
  setLogs: SessionSetLogs;
}): CompletedSessionResult {
  const completedAt = new Date().toISOString();

  return {
    id: `result-${Date.now()}`,
    completedAt,
    session,
    objectiveId,
    objectiveName,
    setLogs,
    summary: summarizeSession(session, setLogs),
    missionSummary: summarizeMissionWork(session, setLogs),
  };
}
