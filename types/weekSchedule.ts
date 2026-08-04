export type WeekScheduleAssignment = {
  dayOfWeek: number;
  objectiveId: string;
  adaptation?: {
    kind: "complement_after_recent" | "rotate_and_trim" | "standard";
    originalObjectiveId?: string;
    note?: string;
  };
};

/** Persisted day→mission map for the current calendar week. */
export type WeekSchedule = {
  weekStart: string;
  assignments: WeekScheduleAssignment[];
  coachNotes: string[];
  updatedAt: string;
};
