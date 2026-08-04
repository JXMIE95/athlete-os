import type { AthleteState } from "../types/state";

export const TODAY_STATE: AthleteState = {
  sleepHours: 7,
  energy: 7,
  motivation: 8,
  stress: 4,
  soreness: 3,
  availableMinutes: 75,
  pain: {
    shoulder: { hasPain: true, severity: 3 },
    hip: { hasPain: true, severity: 3 },
    upperBack: { hasPain: false, severity: 0 },
    lowerBack: { hasPain: true, severity: 2 },
    neck: { hasPain: false, severity: 0 },
    knee: { hasPain: false, severity: 0 },
    ankle: { hasPain: false, severity: 0 },
  },
};
