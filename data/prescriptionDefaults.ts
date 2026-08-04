import type { ExerciseCategory } from "../types/exercise";

export type PrescriptionTemplate = {
  sets?: number;
  reps?: string;
  duration?: string;
  tempo?: string;
  rest?: string;
  notes?: string;
};

export const PRESCRIPTION_TEMPLATES: Record<
  ExerciseCategory,
  PrescriptionTemplate
> = {
  warmup: {
    sets: 2,
    reps: "8-10",
    rest: "30 sec",
    notes: "Smooth, controlled movement. Build heat without fatigue.",
  },
  skill: {
    sets: 4,
    reps: "3",
    rest: "2 min",
    notes: "Quality over quantity. Stop before form breaks down.",
  },
  power: {
    sets: 5,
    reps: "3",
    tempo: "X",
    rest: "90 sec",
    notes: "Explosive intent. Stop if output drops.",
  },
  strength: {
    sets: 4,
    reps: "6",
    tempo: "31X1",
    rest: "2-3 min",
    notes: "Control the eccentric. Leave reps in reserve.",
  },
  accessory: {
    sets: 3,
    reps: "8/side",
    rest: "90 sec",
    notes: "Support the main work without adding excessive fatigue.",
  },
  conditioning: {
    duration: "20 min",
    notes: "Steady aerobic pace. Stay in zone 2.",
  },
  mobility: {
    sets: 2,
    reps: "5/side",
    rest: "30 sec",
    notes: "Quality over range. Breathe into tight positions.",
  },
};
