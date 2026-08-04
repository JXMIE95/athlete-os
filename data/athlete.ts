import type { Athlete } from "../types/athlete";

export const DEFAULT_ATHLETE: Athlete = {
  id: "jamie",
  name: "Jamie",
  age: 30,
  heightCm: 188,
  weightKg: 105,
  trainingAge: "advanced",
  availableDays: 4,
  trainingDays: [1, 2, 4, 5],
  goals: ["lose_fat", "build_muscle", "athletic_performance", "mobility"],
  injuries: [
    {
      area: "shoulder",
      severity: 3,
      notes: "Shoulders feel cranky after carrying baby",
    },
    {
      area: "hip",
      severity: 3,
      notes: "Right hip occasionally flares up",
    },
    {
      area: "lower_back",
      severity: 3,
      notes: "Lower back occasionally tight",
    },
  ],
  baselineLifts: [
    {
      exerciseId: "high-bar-squat",
      value: 120,
      repMaxType: "5RM",
    },
    {
      exerciseId: "bench-press",
      value: 100,
      repMaxType: "5RM",
    },
  ],
  equipmentAccess: [
    "barbell",
    "dumbbell",
    "sled",
    "rings",
    "cable",
    "box",
    "bodyweight",
  ],
};
