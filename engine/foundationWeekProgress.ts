import type { AthleteProgress, AthleteOnboardingSnapshot } from "../types/athleteProgress";

export function shouldUseFoundationWeek(
  onboarding: AthleteOnboardingSnapshot | undefined,
  sessionsCompleted: number
): boolean {
  if (!onboarding?.foundationWeekActive) return false;
  return sessionsCompleted < onboarding.starterProgram.totalSessions;
}

/** End foundation week after starter sessions are complete */
export function graduateFoundationWeek(
  progress: AthleteProgress
): AthleteProgress {
  const onboarding = progress.onboarding;
  if (!onboarding?.foundationWeekActive) return progress;

  if (progress.sessionHistory.length >= onboarding.starterProgram.totalSessions) {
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
