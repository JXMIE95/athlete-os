import type {
    AdaptationDecision,
    AdaptationEvent,
  } from "../types/adaptation";
  
  export function decideAdaptation(
    event: AdaptationEvent
  ): AdaptationDecision {
    if (event.type === "missed_session") {
      return {
        id: "decision-missed-session",
        eventId: event.id,
        action: "move_session",
        message:
          "You missed a full session. The next session should preserve the highest-priority strength and power work.",
      };
    }
  
    if (event.type === "equipment_unavailable") {
      return {
        id: "decision-equipment-unavailable",
        eventId: event.id,
        action: "swap_exercise",
        message:
          "Equipment is unavailable. Swap to the closest movement pattern and training effect.",
      };
    }
  
    if (event.type === "pain_flag") {
      return {
        id: "decision-pain-flag",
        eventId: event.id,
        action: "reduce_load",
        message:
          "Pain has been flagged. Reduce loading and choose a joint-friendlier variation.",
      };
    }
  
    if (event.type === "poor_sleep" || event.type === "low_readiness") {
      return {
        id: "decision-low-readiness",
        eventId: event.id,
        action: "reduce_volume",
        message:
          "Readiness is low. Keep the main training intent but reduce total volume.",
      };
    }
  
    return {
      id: "decision-continue",
      eventId: event.id,
      action: "continue_as_planned",
      message: "Continue as planned.",
    };
  }