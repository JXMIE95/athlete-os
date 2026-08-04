export type CompetitionType =
  | "hyrox"
  | "marathon"
  | "half_marathon"
  | "10k"
  | "5k"
  | "sprint_triathlon"
  | "olympic_triathlon"
  | "powerlifting"
  | "weightlifting"
  | "crossfit"
  | "rugby"
  | "football_soccer"
  | "basketball"
  | "mma"
  | "boxing"
  | "tennis"
  | "sprint_100m"
  | "general";

export type CompetitionPhase = "base" | "build" | "peak" | "taper";

export type CompetitionTarget = {
  type: CompetitionType;
  label: string;
  date: string;
  weeksOut: number;
  phase: CompetitionPhase;
};

export const COMPETITION_OPTIONS: Array<{
  value: CompetitionType;
  label: string;
  description: string;
}> = [
  { value: "hyrox", label: "Hyrox", description: "Hybrid race — engine + strength under fatigue" },
  { value: "marathon", label: "Marathon", description: "26.2 mi — aerobic base and durability" },
  { value: "half_marathon", label: "Half Marathon", description: "13.1 mi — threshold and aerobic power" },
  { value: "10k", label: "10K Run", description: "Speed-endurance and lactate tolerance" },
  { value: "5k", label: "5K Run", description: "VO₂ and speed development" },
  { value: "sprint_triathlon", label: "Sprint Triathlon", description: "Swim/bike/run — mixed modal capacity" },
  { value: "olympic_triathlon", label: "Olympic Triathlon", description: "Longer multi-sport — aerobic dominance" },
  { value: "powerlifting", label: "Powerlifting", description: "Squat, bench, deadlift peak" },
  { value: "weightlifting", label: "Olympic Weightlifting", description: "Snatch and clean & jerk" },
  { value: "crossfit", label: "CrossFit Competition", description: "Mixed modal — strength + engine + skill" },
  { value: "rugby", label: "Rugby", description: "Contact sport — robustness and repeat sprint" },
  { value: "football_soccer", label: "Football / Soccer", description: "Field sport — COD and aerobic base" },
  { value: "basketball", label: "Basketball", description: "Court sport — jump and COD" },
  { value: "mma", label: "MMA / Combat", description: "Combat — conditioning and power endurance" },
  { value: "boxing", label: "Boxing", description: "Combat — footwork and work capacity" },
  { value: "tennis", label: "Tennis", description: "Court — lateral speed and repeat effort" },
  { value: "sprint_100m", label: "100m Sprint", description: "Max velocity and acceleration" },
  { value: "general", label: "General Event", description: "Custom peak date — balanced taper" },
];

export const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export const DEFAULT_TRAINING_DAYS: Record<3 | 4 | 5, number[]> = {
  3: [1, 3, 5],
  4: [1, 2, 4, 5],
  5: [1, 2, 3, 4, 5],
};

export function competitionLabel(type: CompetitionType): string {
  return COMPETITION_OPTIONS.find((o) => o.value === type)?.label ?? type;
}

export function resolveCompetitionTarget(
  type: CompetitionType,
  dateIso: string,
  now = new Date()
): CompetitionTarget {
  const target = new Date(dateIso);
  const msPerWeek = 7 * 24 * 60 * 60 * 1000;
  const weeksOut = Math.max(
    0,
    Math.ceil((target.getTime() - now.getTime()) / msPerWeek)
  );

  let phase: CompetitionPhase = "base";
  if (weeksOut <= 1) phase = "taper";
  else if (weeksOut <= 3) phase = "peak";
  else if (weeksOut <= 8) phase = "build";

  return {
    type,
    label: competitionLabel(type),
    date: dateIso,
    weeksOut,
    phase,
  };
}
