import type { CompletedSessionResult } from "../types/sessionResult";
import type { TrainingObjective } from "../types/objectives";
import type { MovementPattern } from "../types/movement";
import { canonicalPattern } from "../types/movement";
import {
  patternStressForMission,
  type WeekPatternStress,
} from "./weekMissionOrdering";
import {
  recentExerciseIdsFromHistory,
  buildExerciseDeprioritizeSet,
} from "./recentExercises";

/** Preferred complementary missions when avoiding back-to-back repeat focus. */
export const MISSION_COMPLEMENTS: Record<string, string[]> = {
  "lower-force": ["upper-strength", "mobility", "zone-2"],
  "upper-strength": ["zone-2", "mobility", "lower-force"],
  power: ["upper-strength", "zone-2", "mobility"],
  "zone-2": ["upper-strength", "mobility", "power"],
  mobility: ["upper-strength", "zone-2", "lower-force"],
};

export type SessionAdaptationKind =
  | "complement_after_recent"
  | "rotate_and_trim"
  | "standard";

export type SessionAdaptationContext = {
  kind: SessionAdaptationKind;
  backToBack: boolean;
  trimVolume: boolean;
  recentObjectiveId?: string;
  originalObjectiveId?: string;
  excludeExerciseIds: Set<string>;
  deprioritizeExerciseIds: Set<string>;
  note?: string;
};

export function mostRecentTrainingSession(
  history: CompletedSessionResult[],
  now = new Date()
): CompletedSessionResult | undefined {
  return [...history]
    .filter((entry) => {
      const at = Date.parse(entry.completedAt);
      return entry.objectiveId !== "recovery-movement" && Number.isFinite(at) && at <= now.getTime();
    })
    .sort(
      (a, b) =>
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    )[0];
}

export function trainedWithinHours(
  history: CompletedSessionResult[],
  hours: number,
  now = new Date()
): boolean {
  const recent = mostRecentTrainingSession(history, now);
  if (!recent) return false;

  const elapsedMs = now.getTime() - new Date(recent.completedAt).getTime();
  return elapsedMs >= 0 && elapsedMs <= hours * 60 * 60 * 1000;
}

/** True when the athlete trained within the last ~36 hours (yesterday or back-to-back). */
export function trainedRecently(
  history: CompletedSessionResult[],
  now = new Date()
): boolean {
  return trainedWithinHours(history, 36, now);
}

export function missionsSharePatterns(
  missionAId: string,
  missionBId: string
): boolean {
  if (missionAId === missionBId) return true;

  const stressA = patternStressForMission({ id: missionAId } as TrainingObjective);
  const stressB = patternStressForMission({ id: missionBId } as TrainingObjective);

  for (const pattern of Object.keys(stressA) as MovementPattern[]) {
    if ((stressA[pattern] ?? 0) > 0 && (stressB[pattern] ?? 0) > 0) {
      return true;
    }
  }

  return false;
}

export function shouldAvoidMissionRepeat(
  candidateMissionId: string,
  recentObjectiveId: string
): boolean {
  return (
    candidateMissionId === recentObjectiveId ||
    missionsSharePatterns(candidateMissionId, recentObjectiveId)
  );
}

export function findComplementMission(
  candidates: TrainingObjective[],
  avoidMissionId: string
): TrainingObjective | undefined {
  const preferred = MISSION_COMPLEMENTS[avoidMissionId] ?? [];

  for (const id of preferred) {
    const match = candidates.find(
      (mission) =>
        mission.id === id &&
        !shouldAvoidMissionRepeat(mission.id, avoidMissionId)
    );
    if (match) return match;
  }

  return candidates.find(
    (mission) => !shouldAvoidMissionRepeat(mission.id, avoidMissionId)
  );
}

export function adaptMissionOrderForBackToBack({
  ordered,
  openDays,
  todayDow,
  recentObjectiveId,
  missionLookup,
}: {
  ordered: TrainingObjective[];
  openDays: number[];
  todayDow: number;
  recentObjectiveId: string;
  missionLookup: Map<string, TrainingObjective>;
}): {
  missions: TrainingObjective[];
  adaptation?: {
    kind: SessionAdaptationKind;
    originalObjectiveId?: string;
    note: string;
  };
} {
  if (openDays.length === 0 || openDays[0] !== todayDow || ordered.length === 0) {
    return { missions: ordered };
  }

  const todayMission = ordered[0];
  if (!shouldAvoidMissionRepeat(todayMission.id, recentObjectiveId)) {
    return { missions: ordered };
  }

  const complement = findComplementMission(
    ordered.filter((mission) => mission.id !== todayMission.id),
    recentObjectiveId
  );

  if (!complement) {
    return {
      missions: ordered,
      adaptation: {
        kind: "rotate_and_trim",
        originalObjectiveId: todayMission.id,
        note: `You trained ${labelMission(recentObjectiveId, missionLookup)} recently — keeping today's focus but rotating exercises and trimming volume.`,
      },
    };
  }

  const deferred = todayMission;
  const laterDays = openDays.slice(1);
  const reordered = [complement, ...ordered.filter((m) => m.id !== complement.id)];

  if (laterDays.length > 0 && !reordered.slice(1).some((m) => m.id === deferred.id)) {
    reordered.splice(1, 0, deferred);
  }

  return {
    missions: reordered,
    adaptation: {
      kind: "complement_after_recent",
      originalObjectiveId: deferred.id,
      note: `You trained ${labelMission(recentObjectiveId, missionLookup)} recently — today shifts to ${complement.name}; ${deferred.name} moves to a later slot.`,
    },
  };
}

function labelMission(
  id: string,
  lookup: Map<string, TrainingObjective>
): string {
  return lookup.get(id)?.name ?? id;
}

export function resolveSessionAdaptation({
  sessionHistory,
  todayAssignment,
  now = new Date(),
}: {
  sessionHistory: CompletedSessionResult[];
  todayAssignment?: {
    adaptation?: {
      kind: SessionAdaptationKind;
      originalObjectiveId?: string;
      note?: string;
    };
  };
  now?: Date;
}): SessionAdaptationContext {
  const recent = mostRecentTrainingSession(sessionHistory, now);
  const backToBack = trainedRecently(sessionHistory, now);
  const recentObjectiveId = recent?.objectiveId;
  const kind = todayAssignment?.adaptation?.kind ?? "standard";
  const trimVolume =
    backToBack &&
    (kind === "rotate_and_trim" || kind === "complement_after_recent");

  const recentExerciseIds = backToBack
    ? recentExerciseIdsFromHistory(sessionHistory, {
        now,
        maxSessions: 1,
        withinDays: 2,
      })
    : new Set<string>();

  const deprioritizeExerciseIds = backToBack
    ? buildExerciseDeprioritizeSet(sessionHistory, {
        now,
        maxSessions: 2,
        withinDays: 3,
        extraIds: recentExerciseIds,
      })
    : new Set<string>();

  return {
    kind,
    backToBack,
    trimVolume,
    recentObjectiveId,
    originalObjectiveId: todayAssignment?.adaptation?.originalObjectiveId,
    excludeExerciseIds: recentExerciseIds,
    deprioritizeExerciseIds,
    note: todayAssignment?.adaptation?.note,
  };
}

export function patternStressBoostFromRecent(
  base: WeekPatternStress,
  recentObjectiveId: string
): WeekPatternStress {
  return {
    ...base,
    ...Object.fromEntries(
      Object.entries(patternStressForMission({ id: recentObjectiveId } as TrainingObjective)).map(
        ([pattern, load]) => [pattern, (base[pattern as MovementPattern] ?? 0) + (load ?? 0) * 2]
      )
    ),
  } as WeekPatternStress;
}
