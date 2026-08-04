import type { AthleteProgress } from "../types/athleteProgress";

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
