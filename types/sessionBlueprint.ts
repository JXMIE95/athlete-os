import type { TrainingIntent } from "./intent";
import type { ExerciseCategory, MovementPattern } from "./exercise";

export type SessionComponentKind =
  | "warmup"
  | "power"
  | "strength"
  | "accessory"
  | "posterior_chain"
  | "single_leg"
  | "upper_push"
  | "upper_pull"
  | "core"
  | "conditioning"
  | "mobility";

export type SessionComponent = {
  kind: SessionComponentKind;
  movementPattern?: MovementPattern;
  category?: ExerciseCategory;
  optional?: boolean;
};

export type SessionBlueprint = {
  id: string;
  mission: TrainingIntent;
  name: string;
  components: SessionComponent[];
};
