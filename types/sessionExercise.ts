import type { Exercise } from "./exercise";
import type { Prescription } from "./prescription";
import type { ExerciseCoachingDetail } from "../lib/exerciseCoaching";
import type { SessionPhase } from "./sessionPhase";

export type SelectionReason = string;

export type SessionExercise = {
  id: string;
  exercise: Exercise;
  prescription: Prescription;
  selectionReason: SelectionReason;
  coaching?: ExerciseCoachingDetail;
  foundationSlot?: boolean;
  sessionPhase?: SessionPhase;
  rampSet?: boolean;
  /** True for supplementary preparation, not the primary mission work. */
  preparation?: boolean;
  /** Prescribed role, used when reducing volume to fit the time budget. */
  slotPriority?: "primary" | "secondary" | "accessory" | "optional" | "filler";
};