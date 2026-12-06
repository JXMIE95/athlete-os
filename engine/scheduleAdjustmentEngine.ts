import type { Athlete } from "../types/athlete";
import type { AthleteProgress } from "../types/athleteProgress";
import type { TrainingObjective } from "../types/objectives";
import type { AthleteState } from "../types/state";
import type { WeekSchedule, WeekScheduleAssignment } from "../types/weekSchedule";
import { DAY_LABELS } from "../types/competition";
import { missionCompletionRate } from "./sessionProgressUpdates";
import { sortObjectivesByPriority } from "./objectivePlanner";
import {
  mergePatternStress,
  orderMissionsForRemainingWeek,
  patternStressForMission,
  type WeekPatternStress,
} from "./weekMissionOrdering";
import { recentPatternStressFromHistory } from "./recentExercises";
import { calculateReadiness } from "./readiness";
import {
  sessionByTrainingDay,
  sessionsCompletedThisWeek,
  startOfWeek,
} from "../lib/weekBounds";
import {
  adaptMissionOrderForBackToBack,
  mostRecentTrainingSession,
  patternStressBoostFromRecent,
  trainedRecently,
} from "./sessionAdaptation";

export type ScheduleAdjustmentInput = {
  athlete: Athlete;
  progress: AthleteProgress;
  newTrainingDays: number[];
  previousTrainingDays?: number[];
  state?: AthleteState;
  now?: Date;
};

export type ScheduleAdjustmentResult = {
  objectives: TrainingObjective[];
  weekSchedule: WeekSchedule;
  reasons: string[];
};

function sortedUniqueDays(days: number[]): number[] {
  return [...new Set(days.filter(day => Number.isInteger(day) && day >= 0 && day <= 6))].sort((a, b) => a - b);
}

function activeObjectives(objectives: TrainingObjective[]): TrainingObjective[] {
  return sortObjectivesByPriority(
    objectives.filter((o) => o.status === "pending" || o.status === "deferred")
  );
}

function completedObjectiveIdsThisWeek(
  progress: AthleteProgress,
  now: Date
): Set<string> {
  return new Set(
    sessionsCompletedThisWeek(progress.sessionHistory, now)
      .filter((entry) => entry.objectiveId !== "recovery-movement" && missionCompletionRate(entry) >= 0.7)
      .map((entry) => entry.objectiveId)
  );
}

function remainingTrainingDays(
  trainingDays: number[],
  progress: AthleteProgress,
  now: Date
): number[] {
  const todayDow = now.getDay();
  return trainingDays.filter((dow) => {
    if (sessionByTrainingDay(progress.sessionHistory, dow, now)) return false;
    return dow >= todayDow;
  });
}

function missedTrainingDays(
  trainingDays: number[],
  progress: AthleteProgress,
  now: Date
): number[] {
  const todayDow = now.getDay();
  return trainingDays.filter(
    (dow) =>
      dow < todayDow &&
      !sessionByTrainingDay(progress.sessionHistory, dow, now)
  );
}

function patternStressFromCompletedSessions(
  progress: AthleteProgress,
  now: Date
): WeekPatternStress {
  let stress: WeekPatternStress = recentPatternStressFromHistory(
    progress.sessionHistory,
    { maxSessions: 3, now }
  );

  for (const entry of sessionsCompletedThisWeek(progress.sessionHistory, now)) {
    const mission = progress.objectives.find((o) => o.id === entry.objectiveId);
    if (mission) {
      stress = mergePatternStress(stress, patternStressForMission(mission));
    }
  }

  return stress;
}

function preserveAssignments(
  existing: WeekSchedule | undefined,
  weekStartIso: string,
  newTrainingDays: number[],
  progress: AthleteProgress,
  now: Date,
  completedIds: Set<string>,
  recentObjectiveId?: string
): WeekScheduleAssignment[] {
  if (!existing || existing.weekStart !== weekStartIso) return [];

  const todayDow = now.getDay();
  const preserved: WeekScheduleAssignment[] = [];

  for (const assignment of existing.assignments) {
    if (!newTrainingDays.includes(assignment.dayOfWeek)) continue;
    if (assignment.dayOfWeek < todayDow) continue;
    if (completedIds.has(assignment.objectiveId)) continue;
    const objective = progress.objectives.find(o => o.id === assignment.objectiveId);
    if (!objective || !["pending", "deferred"].includes(objective.status)) continue;
    if (preserved.some(a => a.dayOfWeek === assignment.dayOfWeek || a.objectiveId === assignment.objectiveId)) continue;
    if (
      recentObjectiveId &&
      assignment.dayOfWeek === todayDow &&
      assignment.objectiveId === recentObjectiveId
    ) {
      continue;
    }
    if (sessionByTrainingDay(progress.sessionHistory, assignment.dayOfWeek, now)) {
      continue;
    }
    preserved.push(assignment);
  }

  return preserved;
}

function buildCoachNotes({
  preservedCount,
  broughtForward,
  backToBackAdaptation,
  deferredCount,
  missedDays,
  readinessScore,
  firstMission,
}: {
  preservedCount: number;
  broughtForward: boolean;
  backToBackAdaptation?: string;
  deferredCount: number;
  missedDays: number[];
  readinessScore?: number;
  firstMission?: TrainingObjective;
}): string[] {
  const notes: string[] = [];

  if (missedDays.length > 0) {
    const labels = missedDays.map((d) => DAY_LABELS[d]).join(", ");
    notes.push(
      `Missed ${labels} — remaining work rolls forward instead of stacking missed sessions.`
    );
  }

  if (broughtForward) {
    notes.push(
      "Schedule shifted — remaining sessions are re-sequenced, not copied verbatim."
    );
  }

  if (backToBackAdaptation) {
    notes.push(backToBackAdaptation);
  }

  if (preservedCount > 0) {
    notes.push(
      `${preservedCount} planned session(s) kept on their day where the schedule still allows.`
    );
  }

  if (
    readinessScore !== undefined &&
    readinessScore < 60 &&
    firstMission &&
    firstMission.fatigueCost >= 70
  ) {
    notes.push(
      `Readiness is ${readinessScore}/100 — today's slot favours a manageable entry point before heavier work.`
    );
  }

  if (deferredCount > 0) {
    notes.push(
      `${deferredCount} mission(s) deferred to next week — better to land fewer quality sessions than cram the week.`
    );
  }

  return notes;
}

export function adjustScheduleForTrainingDays(
  input: ScheduleAdjustmentInput
): ScheduleAdjustmentResult {
  const now = input.now ?? new Date();
  const newTrainingDays = sortedUniqueDays(input.newTrainingDays);
  const previousTrainingDays = sortedUniqueDays(
    input.previousTrainingDays ?? input.athlete.trainingDays
  );
  const weekStart = startOfWeek(now);
  const weekStartIso = weekStart.toISOString();
  const completedIds = completedObjectiveIdsThisWeek(input.progress, now);
  const remainingDays = remainingTrainingDays(
    newTrainingDays,
    input.progress,
    now
  );
  const missedDays = missedTrainingDays(newTrainingDays, input.progress, now);

  const patternStress = patternStressFromCompletedSessions(input.progress, now);
  const recentSession = mostRecentTrainingSession(input.progress.sessionHistory, now);
  const recentObjectiveId = recentSession?.objectiveId;
  const backToBack = trainedRecently(input.progress.sessionHistory, now);
  const stressForOrdering =
    backToBack && recentObjectiveId
      ? patternStressBoostFromRecent(patternStress, recentObjectiveId)
      : patternStress;
  const readinessScore = input.state
    ? calculateReadiness(input.state).score
    : undefined;

  const missionLookup = new Map(
    input.progress.objectives.map((objective) => [objective.id, objective])
  );

  const missionPool = activeObjectives(input.progress.objectives).filter(
    (objective) => !completedIds.has(objective.id)
  );

  const preserved = preserveAssignments(
    input.progress.weekSchedule,
    weekStartIso,
    newTrainingDays,
    input.progress,
    now,
    completedIds,
    backToBack ? recentObjectiveId : undefined
  );

  const preservedObjectiveIds = new Set(preserved.map((a) => a.objectiveId));
  const preservedDays = new Set(preserved.map((a) => a.dayOfWeek));
  const openDays = remainingDays.filter((dow) => !preservedDays.has(dow));

  const unassignedMissions = missionPool.filter(
    (mission) => !preservedObjectiveIds.has(mission.id)
  );

  const orderedForOpenBase = orderMissionsForRemainingWeek(
    unassignedMissions,
    openDays.length,
    {
      competition: input.progress.onboarding?.competition,
      patternStress: stressForOrdering,
      readinessScore,
    }
  );

  const backToBackResult =
    backToBack && recentObjectiveId
      ? adaptMissionOrderForBackToBack({
          ordered: orderedForOpenBase,
          openDays,
          todayDow: now.getDay(),
          recentObjectiveId,
          missionLookup,
        })
      : { missions: orderedForOpenBase };

  const orderedForOpen = backToBackResult.missions;

  const assignments: WeekScheduleAssignment[] = [...preserved];
  openDays.forEach((dow, index) => {
    const mission = orderedForOpen[index];
    if (mission) {
      const adaptation =
        dow === now.getDay() && backToBackResult.adaptation
          ? {
              kind: backToBackResult.adaptation.kind,
              originalObjectiveId: backToBackResult.adaptation.originalObjectiveId,
              note: backToBackResult.adaptation.note,
            }
          : undefined;

      assignments.push({
        dayOfWeek: dow,
        objectiveId: mission.id,
        adaptation,
      });
    }
  });

  assignments.sort((a, b) => a.dayOfWeek - b.dayOfWeek);

  if (backToBack && recentObjectiveId) {
    const todayIndex = assignments.findIndex(
      (assignment) => assignment.dayOfWeek === now.getDay()
    );
    if (todayIndex >= 0) {
      const todayAssignment = assignments[todayIndex];
      const todayMission = missionLookup.get(todayAssignment.objectiveId);
      const recentMission = missionLookup.get(recentObjectiveId);

      if (
        todayAssignment.objectiveId !== recentObjectiveId &&
        !todayAssignment.adaptation
      ) {
        assignments[todayIndex] = {
          ...todayAssignment,
          adaptation: {
            kind: "complement_after_recent",
            originalObjectiveId: recentObjectiveId,
            note: `You trained ${recentMission?.name ?? recentObjectiveId} recently — today shifts to ${todayMission?.name ?? todayAssignment.objectiveId} instead of repeating the same focus back-to-back.`,
          },
        };
      } else if (
        todayAssignment.objectiveId === recentObjectiveId &&
        !todayAssignment.adaptation
      ) {
        assignments[todayIndex] = {
          ...todayAssignment,
          adaptation: {
            kind: "rotate_and_trim",
            originalObjectiveId: recentObjectiveId,
            note: `You trained ${recentMission?.name ?? recentObjectiveId} recently — keeping the focus but rotating exercises and trimming volume.`,
          },
        };
      }
    }
  }

  const assignedIds = new Set(assignments.map((a) => a.objectiveId));
  const assignableIds = assignedIds;

  const deferredIds = missionPool
    .filter((mission) => !assignableIds.has(mission.id))
    .map((mission) => mission.id);

  const objectives = input.progress.objectives.map((objective) => {
    if (completedIds.has(objective.id) || objective.status === "completed") {
      return { ...objective, status: "completed" as const };
    }
    if (deferredIds.includes(objective.id)) {
      return { ...objective, status: "deferred" as const };
    }
    if (assignableIds.has(objective.id)) {
      return { ...objective, status: "pending" as const };
    }
    return objective;
  });

  const broughtForward =
    !previousTrainingDays.includes(now.getDay()) &&
    newTrainingDays.includes(now.getDay()) &&
    assignments.some((a) => a.dayOfWeek === now.getDay());

  const firstToday = assignments.find((a) => a.dayOfWeek === now.getDay());
  const firstMission = firstToday
    ? objectives.find((o) => o.id === firstToday.objectiveId)
    : undefined;

  const coachNotes = buildCoachNotes({
    preservedCount: preserved.length,
    broughtForward,
    backToBackAdaptation: backToBackResult.adaptation?.note,
    deferredCount: deferredIds.length,
    missedDays,
    readinessScore,
    firstMission,
  });

  const reasons: string[] = [...coachNotes];
  if (assignments.length > 0) {
    const sequence = assignments
      .map((a) => {
        const mission = objectives.find((o) => o.id === a.objectiveId);
        return `${DAY_LABELS[a.dayOfWeek]}: ${mission?.name ?? a.objectiveId}`;
      })
      .join(" · ");
    reasons.unshift(`Remaining week plan — ${sequence}.`);
  }

  return {
    objectives,
    weekSchedule: {
      weekStart: weekStartIso,
      assignments,
      coachNotes,
      updatedAt: now.toISOString(),
    },
    reasons,
  };
}

export function previewScheduleAdjustment(
  input: ScheduleAdjustmentInput
): { reasons: string[] } {
  return { reasons: adjustScheduleForTrainingDays(input).reasons };
}

export function resolveWeekMissionAssignments({
  progress,
  trainingDays,
  orderedMissions,
  now = new Date(),
  competition,
  patternStress,
  readinessScore,
}: {
  progress: AthleteProgress;
  trainingDays: number[];
  orderedMissions: TrainingObjective[];
  now?: Date;
  competition?: import("../types/competition").CompetitionTarget;
  patternStress?: WeekPatternStress;
  readinessScore?: number;
}): Map<number, TrainingObjective> {
  const weekStartIso = startOfWeek(now).toISOString();
  const map = new Map<number, TrainingObjective>();

  const findMission = (id: string) =>
    progress.objectives.find((o) => o.id === id) ??
    orderedMissions.find((o) => o.id === id);

  const completedIds = completedObjectiveIdsThisWeek(progress, now);
  const preserved = preserveAssignments(progress.weekSchedule, weekStartIso, trainingDays, progress, now, completedIds);
  for (const assignment of preserved) {
    const mission = findMission(assignment.objectiveId);
    if (mission) map.set(assignment.dayOfWeek, { ...mission, status: "pending" });
  }
  const assigned = new Set(preserved.map(a => a.objectiveId));
  const remainingDays = remainingTrainingDays(sortedUniqueDays(trainingDays), progress, now).filter(day => !map.has(day));
  // Fill vacant future slots from the live roster, including previously deferred
  // work. A stale saved schedule must not suppress uncompleted missions.
  const pool = progress.objectives.filter(m => (m.status === "pending" || m.status === "deferred") && !completedIds.has(m.id) && !assigned.has(m.id));
  const recentSession = mostRecentTrainingSession(progress.sessionHistory, now);
  const recentObjectiveId = recentSession?.objectiveId;
  const backToBack = trainedRecently(progress.sessionHistory, now);
  const stressForOrdering =
    backToBack && recentObjectiveId && patternStress
      ? patternStressBoostFromRecent(patternStress, recentObjectiveId)
      : patternStress;

  const orderedBase = orderMissionsForRemainingWeek(pool, remainingDays.length, {
    competition,
    patternStress: stressForOrdering,
    readinessScore,
  });

  const missionLookup = new Map(
    progress.objectives.map((objective) => [objective.id, objective])
  );

  const ordered =
    backToBack && recentObjectiveId
      ? adaptMissionOrderForBackToBack({
          ordered: orderedBase,
          openDays: remainingDays,
          todayDow: now.getDay(),
          recentObjectiveId,
          missionLookup,
        }).missions
      : orderedBase;

  remainingDays.forEach((dow, index) => {
    const mission = ordered[index];
    if (mission) map.set(dow, mission);
  });

  return map;
}
