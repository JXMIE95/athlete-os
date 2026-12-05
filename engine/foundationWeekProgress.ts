import type { CompletedSessionResult } from "../types/sessionResult";
import { missionCompletionRate } from "./sessionProgressUpdates";
import type { AthleteProgress, AthleteOnboardingSnapshot } from "../types/athleteProgress";

export function shouldUseFoundationWeek(
  onboarding: AthleteOnboardingSnapshot | undefined,
  sessionsCompleted: number
): boolean {
  if (!onboarding?.foundationWeekActive) return false;
  return sessionsCompleted < onboarding.starterProgram.totalSessions;
}

/** Count completed, non-recovery starter sessions, not every history row. */
export function completedFoundationSessions(history: CompletedSessionResult[], evaluatedAt?: string): number {
  const parsed = evaluatedAt ? Date.parse(evaluatedAt) : Date.now();
  const cutoff = Number.isFinite(parsed) ? parsed : Date.now();
  const ids = new Set<string>();
  for (const result of history) {
    const completed = Date.parse(result.completedAt);
    if (!Number.isFinite(completed) || completed > cutoff || result.session.isRecoverySession ||
        result.session.isDeloadSession || result.objectiveId === "recovery-movement" ||
        !result.session.focus.includes("foundation-week") || missionCompletionRate(result) < 0.7) continue;
    ids.add(result.session.id);
  }
  return ids.size;
}

/** End foundation week after starter sessions are complete */
export function graduateFoundationWeek(
  progress: AthleteProgress
): AthleteProgress {
  const onboarding = progress.onboarding;
  if (!onboarding?.foundationWeekActive) return progress;

  if (completedFoundationSessions(progress.sessionHistory, progress.sessionHistory[0]?.completedAt) >= onboarding.starterProgram.totalSessions) {
    return {
      ...progress,
      onboarding: {
        ...onboarding,
        foundationWeekActive: false,
      },
    };
  }

  return progress;
}
