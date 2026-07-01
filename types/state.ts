import type { Equipment } from "./exercise";

export type PainArea =
  | "shoulder"
  | "hip"
  | "lowerBack"
  | "knee"
  | "ankle";

export type AthleteState = {
  sleepHours: number;
  energy: number; // 1-10
  motivation: number; // 1-10
  stress: number; // 1-10
  soreness: number; // 1-10
  readiness: number; // 1-100
  availableMinutes: number;
  equipment: Equipment[];

  pain: Record<PainArea, number>; // 0-10
};