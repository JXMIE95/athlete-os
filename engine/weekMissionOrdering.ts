import type { CompetitionTarget } from "../types/competition";
import type { TrainingObjective } from "../types/objectives";
import type { MovementPattern } from "../types/movement";
import { canonicalPattern } from "../types/movement";

const MISSION_PRIMARY_PATTERNS: Partial<Record<string, MovementPattern[]>> = {
  "lower-force": ["squat", "hinge", "lunge"],
  "upper-strength": ["push", "pull"],
  power: ["jump", "sprint", "throw"],
  "zone-2": ["locomotion"],
  mobility: ["mobility"],
};

export type WeekPatternStress = Partial<Record<MovementPattern, number>>;

export function patternStressForMission(
  mission: TrainingObjective
): WeekPatternStress {
  const patterns = MISSION_PRIMARY_PATTERNS[mission.id] ?? [];
  const stress: WeekPatternStress = {};
  const load = Math.max(1, Math.round(mission.fatigueCost / 30));

  for (const pattern of patterns) {
    stress[canonicalPattern(pattern)] = load;
  }

  return stress;
}

export function mergePatternStress(
  base: WeekPatternStress,
  addition: WeekPatternStress
): WeekPatternStress {
  const merged = { ...base };
  for (const [pattern, value] of Object.entries(addition) as Array<
    [MovementPattern, number]
  >) {
    merged[pattern] = (merged[pattern] ?? 0) + value;
  }
  return merged;
}

// DT-042: preserve the weekly allocation before sequencing its workload.
function compareMissionAllocation(a: TrainingObjective, b: TrainingObjective): number {
  return Number(b.status === "pending") - Number(a.status === "pending") ||
    b.priority + b.urgency - a.priority - a.urgency;
}

export function orderMissionsForWeek(
  missions: TrainingObjective[],
  sessionsPerWeek: number,
  options?: { competition?: CompetitionTarget }
): TrainingObjective[] {
  const ranked = [...missions]
    .filter((m) => m.status === "pending" || m.status === "deferred")
    .sort(compareMissionAllocation);

  const slice = ranked.slice(0, sessionsPerWeek);
  if (slice.length <= 1) return slice;

  if (options?.competition?.phase === "taper") {
    return [...slice].sort((a, b) => a.fatigueCost - b.fatigueCost);
  }

  if (options?.competition?.phase === "peak") {
    return [...slice].sort((a, b) => {
      const aPower = a.id === "power" || a.intent === "develop_power" ? 1 : 0;
      const bPower = b.id === "power" || b.intent === "develop_power" ? 1 : 0;
      if (bPower !== aPower) return bPower - aPower;
      return b.fatigueCost - a.fatigueCost;
    });
  }

  return [...slice].sort((a, b) => b.fatigueCost - a.fatigueCost);
}

/** Sequences remaining missions from today forward with coach-aware spacing. */
export function orderMissionsForRemainingWeek(
  missions: TrainingObjective[],
  slotCount: number,
  options?: {
    competition?: CompetitionTarget;
    patternStress?: WeekPatternStress;
    readinessScore?: number;
  }
): TrainingObjective[] {
  const ranked = missions
    .filter((m) => m.status === "pending" || m.status === "deferred")
    .sort(compareMissionAllocation);

  let selected = ranked.slice(0, slotCount);
  if (selected.length <= 1) return selected;

  selected = orderMissionsForWeek(selected, slotCount, {
    competition: options?.competition,
  });

  if (
    options?.readinessScore !== undefined &&
    options.readinessScore < 60 &&
    selected.length > 1
  ) {
    const lightest = [...selected].sort(
      (a, b) => a.fatigueCost - b.fatigueCost
    )[0];
    const lightIdx = selected.findIndex((m) => m.id === lightest.id);
    if (lightIdx > 0) {
      selected = [
        lightest,
        ...selected.filter((_, index) => index !== lightIdx),
      ];
    }
  }

  const stress = options?.patternStress ?? {};
  const lowerLoad = (stress.squat ?? 0) + (stress.hinge ?? 0);
  if (lowerLoad >= 4 && selected.length > 1) {
    const upperIdx = selected.findIndex(
      (m) =>
        m.id === "upper-strength" ||
        m.id === "zone-2" ||
        m.id === "mobility" ||
        m.intent === "improve_mobility"
    );
    if (upperIdx > 0) {
      const [upper] = selected.splice(upperIdx, 1);
      selected.unshift(upper);
    }
  }

  return selected;
}

export function explainMissionOrder(
  ordered: TrainingObjective[],
  competition?: CompetitionTarget
): string {
  if (ordered.length === 0) return "No missions scheduled this week.";

  const sequence = ordered.map((m) => m.name).join(" → ");
  if (competition?.phase === "taper") {
    return `Taper sequencing — lower fatigue first: ${sequence}.`;
  }
  return `Fatigue-aware sequencing — demanding sessions while fresh: ${sequence}.`;
}
