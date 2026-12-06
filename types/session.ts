import type { CompetitionPhase } from "./competition";
import type { SessionExercise } from "./sessionExercise";
import type { SessionNarrative } from "./blockSession";
import type { ExerciseSwapKind } from "../engine/exerciseSwap";

export type ExerciseSwapRecord = {
  fromExerciseId: string;
  fromExerciseName: string;
  toExerciseId: string;
  toExerciseName: string;
  kind: ExerciseSwapKind;
  swappedAt: string;
};

export type TrainingSession = {
  id: string;
  week: number;
  day: number;
  title: string;
  mission: string;
  duration: number;
  focus: string[];
  exercises: SessionExercise[];
  sessionIntro?: string;
  prepFocus?: string;
  sessionNarrative?: SessionNarrative;
  /** Optional recovery-day session — does not affect weekly mission progress. */
  isRecoverySession?: boolean;
  /** A reduced-volume session is not evidence for overload progression. */
  isDeloadSession?: boolean;
  competitionPhase?: CompetitionPhase;
  /** Swaps made during the live session — fed into learning on completion. */
  exerciseSwaps?: ExerciseSwapRecord[];
};
