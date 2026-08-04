import type { TrainingIntent } from "./intent";
import type { ExerciseCategory, MovementPattern } from "./exercise";

export type SessionComponentKind =
  | "warmup"
  | "sprint"
  | "agility"
  | "power"
  | "strength"
  | "accessory"
  | "posterior_chain"
  | "single_leg"
  | "upper_push"
  | "upper_pull"
  | "core"
  | "carry"
  | "conditioning"
  | "mobility";

export type SessionComponent = {
  kind: SessionComponentKind;
  movementPattern?: MovementPattern;
  category?: ExerciseCategory;
  /** Override blueprint mission intent for this slot (e.g. mobility on upper day). */
  searchIntent?: TrainingIntent;
  /** Skip if no match — session continues without this slot. */
  optional?: boolean;
  /** Only attempted when time budget allows after core blueprint slots. */
  filler?: boolean;
};

export type SessionBlueprint = {
  id: string;
  mission: TrainingIntent;
  name: string;
  components: SessionComponent[];
};
