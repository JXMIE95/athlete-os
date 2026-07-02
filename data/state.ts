import type { AthleteState } from "../types/state";

export const TODAY_STATE: AthleteState = {
  sleepHours: 7,
  energy: 7,
  motivation: 8,
  stress: 4,
  soreness: 3,
  readiness: 82,
  availableMinutes: 75,
  equipment: [
    "barbell",
    "dumbbell",
    "sled",
    "rings",
    "cable",
    "box",
    "bodyweight",
  ],
  pain: {
    shoulder: 3,
    hip: 3,
    lowerBack: 2,
    knee: 1,
    ankle: 1,
  },
};
