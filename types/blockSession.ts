import type { CompetitionTarget } from "./competition";

export type BlockSessionContext = {
  weekInBlock: number;
  weekOffset: number;
  totalBlockWeeks: number;
  trainingDayIndex: number;
  dayOfWeek: number;
};

export type SessionNarrative = {
  headline: string;
  goalNote?: string;
  phaseNote?: string;
  blockWeekNote?: string;
  archetypeNote?: string;
};

export type SessionBuildContext = {
  blockContext?: BlockSessionContext;
  competition?: CompetitionTarget;
  adaptation?: {
    backToBack: boolean;
    trimVolume: boolean;
    excludeExerciseIds?: Set<string>;
    deprioritizeExerciseIds?: Set<string>;
  };
};
