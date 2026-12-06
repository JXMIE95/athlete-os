export type PainArea =
  | "shoulder"
  | "hip"
  | "upperBack"
  | "lowerBack"
  | "neck"
  | "knee"
  | "ankle";

export type PainStatus = {
  hasPain: boolean;
  severity: number; // 0-10, only meaningful when hasPain is true
};

export type AthleteState = {
  sleepHours: number;
  energy: number; // 1-10
  motivation: number; // 1-10
  stress: number; // 1-10
  soreness: number; // 1-10
  availableMinutes: number;

  pain: Record<PainArea, PainStatus>;
  sleepQuality?: number;
  illnessSeverity?: number;
  hydration?: number;
  workloadToday?: number;
  /** Athlete requests a lower-volume session today. */
  deloadRequested?: boolean;
};
