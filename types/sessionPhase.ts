export type SessionPhase =
  | "raise"
  | "activate"
  | "mobilize"
  | "potentiate"
  | "train"
  | "accessory"
  | "conditioning"
  | "recovery";

export const SESSION_PHASE_ORDER: SessionPhase[] = [
  "raise",
  "activate",
  "mobilize",
  "potentiate",
  "train",
  "accessory",
  "conditioning",
  "recovery",
];

export const SESSION_PHASE_LABELS: Record<SessionPhase, string> = {
  raise: "Raise",
  activate: "Activate",
  mobilize: "Mobilize",
  potentiate: "Potentiate",
  train: "Train",
  accessory: "Accessory",
  conditioning: "Conditioning",
  recovery: "Recover",
};

export const SESSION_PHASE_HINTS: Record<SessionPhase, string> = {
  raise: "Elevate heart rate and body temperature without fatigue.",
  activate: "Wake up the patterns you'll train today.",
  mobilize: "Open ROM in the joints and tissues for today's work.",
  potentiate: "Ramp nervous system and loading before working sets.",
  train: "Primary intent for today's mission.",
  accessory: "Support work that reinforces the main session.",
  conditioning: "Engine work — sustainable pace, repeatable form.",
  recovery: "Downshift and restore before you leave the gym.",
};
