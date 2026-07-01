export type AdaptationEventType =
  | "missed_session"
  | "missed_exercise"
  | "equipment_unavailable"
  | "pain_flag"
  | "poor_sleep"
  | "high_rpe"
  | "low_readiness";

export type AdaptationSeverity = "low" | "moderate" | "high";

export type AdaptationEvent = {
  id: string;
  type: AdaptationEventType;
  severity: AdaptationSeverity;
  notes?: string;
  exerciseId?: string;
  createdAt: string;
};

export type AdaptationDecision = {
  id: string;
  eventId: string;
  action:
    | "continue_as_planned"
    | "reduce_load"
    | "reduce_volume"
    | "swap_exercise"
    | "move_session"
    | "drop_low_priority_work"
    | "recovery_session";
  message: string;
};