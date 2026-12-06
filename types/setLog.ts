export type SetQuality = "great" | "good" | "hard" | "missed";

export type SetLog = {
  setNumber: number;
  targetReps?: string;
  targetWeight?: number;
  targetRPE?: number;
  actualReps?: number;
  actualWeight?: number;
  actualRPE?: number;
  formBreakdown?: boolean;
  quality: SetQuality;
  completedAt: string;
};

export type ExerciseSetLogs = {
  sessionExerciseId: string;
  sets: SetLog[];
};

export type SessionSetLogs = Record<string, SetLog[]>;
