import type { Athlete } from "../types/athlete";
import type { AthleteProgress } from "../types/athleteProgress";
import type { CompletedSessionResult } from "../types/sessionResult";
import type { TrainingObjective } from "../types/objectives";
import type { AthleteState } from "../types/state";
import type { SessionExercise } from "../types/sessionExercise";
import type { Prescription } from "../types/prescription";
import type { CompetitionTarget, CompetitionPhase } from "../types/competition";
import { DAY_LABELS, activeCompetitionTarget } from "../types/competition";
import { buildWeeklyObjectivesFromGoals, sortObjectivesByPriority } from "./objectivePlanner";
import { recordMissedScheduledSessions, activeMissedSessions } from "./missedSessionEvents";
import { completedFoundationSessions } from "./foundationWeekProgress";
import { buildSession } from "./sessionBuilder";
import { buildDecision, buildScheduledDecision } from "./decisionEngine";
import type { SessionBuildContext } from "../types/blockSession";
import {
  explainMissionOrder,
  mergePatternStress,
  orderMissionsForWeek,
  patternStressForMission,
  type WeekPatternStress,
} from "./weekMissionOrdering";
import { recentPatternStressFromHistory } from "./recentExercises";
import { buildRecoveryDayHint } from "./recoveryDaySession";
import { calculateReadiness, trainingRecoveryContext } from "./readiness";
import { resolveSessionAdaptation } from "./sessionAdaptation";
import {
  adjustScheduleForTrainingDays,
  resolveWeekMissionAssignments,
} from "./scheduleAdjustmentEngine";
import {
  sessionByTrainingDay,
  sessionsCompletedThisWeek,
  startOfWeek as weekStartOf,
} from "../lib/weekBounds";

export type WeekPlanDayStatus =
  | "completed"
  | "today"
  | "scheduled"
  | "skipped"
  | "rest"
  | "projected";

export type WeekPlanExercise = {
  id: string;
  name: string;
  category: string;
  prescription: string;
  sessionPhase?: string;
  isGold: boolean;
  loadReason?: string;
  replacementReason?: string;
  isStarter: boolean;
  isRamp: boolean;
};

export type WeekPlanDay = {
  dayOfWeek: number;
  dayLabel: string;
  mission: TrainingObjective | null;
  sessionTitle: string | null;
  sessionFocus: string | null;
  recoveryHint: string | null;
  exerciseCount: number;
  duration: number;
  exercises: WeekPlanExercise[];
  status: WeekPlanDayStatus;
  competitionPhase?: CompetitionPhase;
  reasons: string[];
};

export type WeekPlan = {
  weekNumber: number;
  weekOffset: number;
  weekLabel: string;
  weekStart: string;
  weekEnd: string;
  isCurrentWeek: boolean;
  trainingDays: number[];
  days: WeekPlanDay[];
  skippedObjectives: string[];
  reasons: string[];
};

export type TrainingBlockPlan = {
  blockTitle: string;
  totalWeeks: number;
  sessionsPerWeek: number;
  weeks: WeekPlan[];
  reasons: string[];
};

const DEFAULT_BLOCK_WEEKS = 4;
const MAX_BLOCK_WEEKS = 12;

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function addWeeks(date: Date, weeks: number): Date {
  return addDays(date, weeks * 7);
}

function endOfWeek(weekStart: Date): Date {
  return addDays(weekStart, 6);
}

function formatWeekLabel(weekStart: Date): string {
  const weekEnd = endOfWeek(weekStart);
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  const start = weekStart.toLocaleDateString("en-GB", opts);
  const end = weekEnd.toLocaleDateString("en-GB", opts);
  return `${start} – ${end}`;
}

function cloneObjective(objective: TrainingObjective): TrainingObjective {
  return { ...objective, status: "pending" };
}

function resolveBlockWeekCount(progress: AthleteProgress, now: Date): number {
  const comp = activeCompetitionTarget(progress.onboarding?.competition, now);
  if (comp && comp.weeksOut > 0) {
    return Math.min(MAX_BLOCK_WEEKS, Math.max(DEFAULT_BLOCK_WEEKS, comp.weeksOut + 1));
  }
  return DEFAULT_BLOCK_WEEKS;
}

// A future week's allocation is based on its first training date, not
// the weekday on which the athlete happens to open the planner.
function competitionForPlannedWeek(
  competition: CompetitionTarget | undefined,
  weekStart: Date,
  trainingDays: number[],
  now: Date,
  isCurrentWeek: boolean
): CompetitionTarget | undefined {
  const firstTrainingDay = Math.min(...trainingDays.filter(d => Number.isInteger(d) && d >= 0 && d <= 6));
  const evaluation = isCurrentWeek ? now : addDays(weekStart, Number.isFinite(firstTrainingDay) ? firstTrainingDay : 0);
  return activeCompetitionTarget(competition, evaluation);
}

function refillWeeklyMissions(
  athlete: Athlete,
  competition?: CompetitionTarget
): TrainingObjective[] {
  return buildWeeklyObjectivesFromGoals(athlete.goals, competition).map(
    cloneObjective
  );
}

function pullMissions(
  queue: TrainingObjective[],
  count: number,
  refill: () => TrainingObjective[]
): { missions: TrainingObjective[]; queue: TrainingObjective[] } {
  let remaining = [...queue];
  const missions: TrainingObjective[] = [];

  while (missions.length < count) {
    if (remaining.length === 0) {
      remaining = refill();
    }
    const next = remaining.shift();
    if (!next) break;
    missions.push(next);
  }

  return { missions, queue: remaining };
}


function buildBlockTitle(
  totalWeeks: number,
  competition?: CompetitionTarget
): string {
  if (competition && competition.weeksOut > 0) {
    return `${competition.label} prep · ${totalWeeks} weeks`;
  }
  return `${totalWeeks}-week training block`;
}

type BuildWeekContext = {
  athlete: Athlete;
  state: AthleteState;
  progress: AthleteProgress;
  weekStart: Date;
  weekOffset: number;
  weekNumber: number;
  isCurrentWeek: boolean;
  now: Date;
  missionAssignments?: TrainingObjective[];
  totalBlockWeeks?: number;
  blockUsedExerciseIds?: Set<string>;
  plannedSessionsBeforeWeek?: number;
};

function formatSessionFocus(focus: string[] | undefined, fallback?: string): string | null {
  const filtered = (focus ?? []).filter(
    (item) => !["coach-built", "optional"].includes(item)
  );
  if (filtered.length > 0) {
    return filtered.slice(0, 3).join(" · ");
  }
  return fallback ?? null;
}

function restDayPlan(
  dayOfWeek: number,
  dayLabel: string,
  sessionHistory: CompletedSessionResult[]
): WeekPlanDay {
  return {
    dayOfWeek,
    dayLabel,
    mission: null,
    sessionTitle: null,
    sessionFocus: null,
    recoveryHint: buildRecoveryDayHint(sessionHistory),
    exerciseCount: 0,
    duration: 0,
    exercises: [],
    status: "rest",
    reasons: [],
  };
}

function buildPlannedDay({
  athlete,
  state,
  progress,
  mission: scheduledMission,
  foundationSessionsCompleted,
  now,
  status,
  reasons = [],
  deprioritizeExerciseIds,
  buildContext,
  patternStress,
  trainingDayIndex,
  dayOfWeek,
}: {
  athlete: Athlete;
  state: AthleteState;
  progress: AthleteProgress;
  mission: TrainingObjective;
  status: WeekPlanDayStatus;
  foundationSessionsCompleted: number;
  now: Date;
  reasons?: string[];
  deprioritizeExerciseIds?: Set<string>;
  buildContext?: SessionBuildContext;
  patternStress?: WeekPatternStress;
  trainingDayIndex: number;
  dayOfWeek: number;
}): Omit<WeekPlanDay, "dayOfWeek" | "dayLabel"> & { usedExerciseIds: string[] } {
  const decisionInput = {
    athlete,
    state,
    objectives: progress.objectives,
    trainingDebt: progress.trainingDebt,
    onboarding: progress.onboarding,
    foundationSessionsCompleted,
    sessionHistory: progress.sessionHistory,
    evaluatedAt: now.toISOString(),
  };
  const decision = status === "today"
    ? buildScheduledDecision({
        ...decisionInput,
        ...trainingRecoveryContext(state, progress, now),
        scheduledObjective: scheduledMission,
      })
    : buildDecision(decisionInput);
  const mission = status === "today" ? decision.chosenObjective : scheduledMission;

  const assignment = progress.weekSchedule?.assignments.find(
    (entry) => entry.dayOfWeek === dayOfWeek
  );
  const sessionAdaptation = resolveSessionAdaptation({
    sessionHistory: progress.sessionHistory,
    todayAssignment: assignment,
    now,
  });

  const sessionBuildContext: SessionBuildContext = {
    blockContext: {
      weekInBlock: buildContext?.blockContext?.weekInBlock ?? 1,
      weekOffset: buildContext?.blockContext?.weekOffset ?? 0,
      totalBlockWeeks: buildContext?.blockContext?.totalBlockWeeks ?? 4,
      trainingDayIndex,
      dayOfWeek,
    },
    competition: activeCompetitionTarget(progress.onboarding?.competition, now),
    adaptation: sessionAdaptation.backToBack
      ? {
          backToBack: true,
          trimVolume: sessionAdaptation.trimVolume,
          excludeExerciseIds: sessionAdaptation.excludeExerciseIds,
          deprioritizeExerciseIds: sessionAdaptation.deprioritizeExerciseIds,
        }
      : undefined,
  };

  const built = buildSession({
    athlete,
    state,
    mission,
    readinessOverride: decision.readiness,
    evaluatedAt: decisionInput.evaluatedAt,
    objectives: progress.objectives,
    persistedDebt: progress.trainingDebt,
    missedSessions: activeMissedSessions(progress, now),
    exercisePerformance: progress.exercisePerformance,
    sessionHistory: progress.sessionHistory,
    onboarding: progress.onboarding,
    foundationSessionsCompleted,
    learningProfile: progress.learning,
    excludeExerciseIds: deprioritizeExerciseIds,
    buildContext: sessionBuildContext,
    patternStress,
  });

  return {
    mission,
    sessionTitle: built.session.title,
    sessionFocus:
      formatSessionFocus(built.session.focus, built.session.prepFocus) ??
      mission.name,
    recoveryHint: null,
    exerciseCount: built.session.exercises.length,
    duration: built.session.duration,
    exercises: toWeekPlanExercises(built.session.exercises),
    status,
    competitionPhase: built.session.competitionPhase,
    reasons: [
      `Mission: ${mission.name}`,
      ...(sessionAdaptation.note ? [sessionAdaptation.note] : []),
      ...reasons,
      ...built.reasons.slice(0, 2),
      ...decision.reasons.slice(0, 1),
    ],
    usedExerciseIds: built.session.exercises.map((entry) => entry.exercise.id),
  };
}

function startOfWeek(date: Date): Date {
  return weekStartOf(date);
}

function sortedObjectives(objectives: TrainingObjective[]): TrainingObjective[] {
  return sortObjectivesByPriority(
    objectives.filter((o) => o.status === "pending" || o.status === "deferred")
  );
}

function formatPrescription(prescription: Prescription): string {
  if (prescription.duration) return prescription.duration;
  if (prescription.sets && prescription.reps) {
    const weight = prescription.targetWeight === undefined ? "" : ` · ${prescription.targetWeight} kg`;
    return `${prescription.sets} × ${prescription.reps}${weight}`;
  }
  return "—";
}

function toWeekPlanExercises(exercises: SessionExercise[]): WeekPlanExercise[] {
  return exercises.map((sessionExercise) => ({
    id: sessionExercise.id,
    name: sessionExercise.exercise.name,
    category: sessionExercise.exercise.category,
    prescription: formatPrescription(sessionExercise.prescription),
    sessionPhase: sessionExercise.sessionPhase,
    isGold: sessionExercise.coaching?.coachingTier === "gold",
    loadReason: sessionExercise.prescription.loadReason,
    replacementReason: sessionExercise.selectionReason.startsWith("Replaced ") ? sessionExercise.selectionReason : undefined,
    isStarter: !!sessionExercise.foundationSlot,
    isRamp: !!sessionExercise.rampSet,
  }));
}

export function rescheduleObjectivesForTrainingDays(
  objectives: TrainingObjective[],
  trainingDays: number[],
  sessionsCompletedThisWeek: number
): { objectives: TrainingObjective[]; skippedIds: string[]; reasons: string[] } {
  const active = sortedObjectives(objectives);
  const slotsRemaining = Math.max(0, trainingDays.length - sessionsCompletedThisWeek);
  const assignable = active.slice(0, slotsRemaining);
  const skipped = active.slice(slotsRemaining);

  const reasons: string[] = [];
  if (skipped.length > 0) {
    reasons.push(
      `Training days reduced — ${skipped.length} mission(s) deferred to next week: ${skipped.map((o) => o.name).join(", ")}.`
    );
  }

  const skippedIds = skipped.map((o) => o.id);
  const updated = objectives.map((objective) => {
    if (skippedIds.includes(objective.id)) {
      return { ...objective, status: "deferred" as const };
    }
    if (assignable.some((a) => a.id === objective.id)) {
      return { ...objective, status: "pending" as const };
    }
    return objective;
  });

  return { objectives: updated, skippedIds, reasons };
}

export function buildWeekPlan({
  athlete,
  state,
  progress,
  now = new Date(),
}: {
  athlete: Athlete;
  state: AthleteState;
  progress: AthleteProgress;
  now?: Date;
}): WeekPlan {
  const weekStart = startOfWeek(now);
  return buildWeekPlanFromContext({
    athlete,
    state,
    progress,
    weekStart,
    weekOffset: 0,
    weekNumber: 1,
    isCurrentWeek: true,
    now,
  });
}

function buildWeekPlanFromContext(ctx: BuildWeekContext): WeekPlan {
  const { athlete, state, progress, weekStart, weekOffset, weekNumber, isCurrentWeek, now } =
    ctx;
  const trainingDays = [...athlete.trainingDays].sort((a, b) => a - b);
  const todayDow = now.getDay();
  const reasons: string[] = [];
  const weekEnd = endOfWeek(weekStart);

  const competition = competitionForPlannedWeek(
    progress.onboarding?.competition, weekStart, trainingDays, now, isCurrentWeek
  );

  const sourceObjectives =
    ctx.missionAssignments ?? sortedObjectives(progress.objectives);
  const orderedMissions = orderMissionsForWeek(
    sourceObjectives,
    trainingDays.length,
    { competition }
  );

  if (orderedMissions.length > 0) {
    reasons.push(explainMissionOrder(orderedMissions, competition));
  }

  if (progress.weekSchedule?.coachNotes?.length && isCurrentWeek) {
    reasons.push(...progress.weekSchedule.coachNotes.slice(0, 2));
  }

  let projectedMissionIndex = 0;

  const weekUsedExerciseIds = new Set<string>(ctx.blockUsedExerciseIds ?? []);
  let weekPatternStress: WeekPatternStress = recentPatternStressFromHistory(
    progress.sessionHistory,
    { maxSessions: 3, now }
  );

  const missionByDay = resolveWeekMissionAssignments({
    progress,
    trainingDays,
    orderedMissions,
    now,
    competition,
    patternStress: weekPatternStress,
    readinessScore: calculateReadiness(state).score,
  });

  let foundationSessionsCompleted = completedFoundationSessions(progress.sessionHistory, now.toISOString()) + (ctx.plannedSessionsBeforeWeek ?? 0);
  const days: WeekPlanDay[] = DAY_LABELS.map((dayLabel, dayOfWeek) => {
    const isTrainingDay = trainingDays.includes(dayOfWeek);

    if (!isTrainingDay) {
      return restDayPlan(dayOfWeek, dayLabel, progress.sessionHistory);
    }

    if (isCurrentWeek) {
      const trainingDayIndex = trainingDays.indexOf(dayOfWeek);
      const historyEntry = sessionByTrainingDay(
        progress.sessionHistory,
        dayOfWeek,
        now
      );

      if (historyEntry) {
        const exercises = historyEntry.session.exercises
          ? toWeekPlanExercises(historyEntry.session.exercises)
          : [];
        const historyMission =
          progress.objectives.find((o) => o.id === historyEntry.objectiveId) ??
          null;
        if (historyMission) {
          weekPatternStress = mergePatternStress(
            weekPatternStress,
            patternStressForMission(historyMission)
          );
        }
        for (const item of historyEntry.session.exercises) {
          weekUsedExerciseIds.add(item.exercise.id);
        }
        return {
          dayOfWeek,
          dayLabel,
          mission:
            progress.objectives.find((o) => o.id === historyEntry.objectiveId) ??
            null,
          sessionTitle: historyEntry.session.title ?? "Completed session",
          sessionFocus:
            formatSessionFocus(
              historyEntry.session.focus,
              historyEntry.session.prepFocus
            ) ?? historyMission?.name ?? null,
          recoveryHint: null,
          exerciseCount: exercises.length,
          duration: historyEntry.session.duration ?? 0,
          exercises,
          status: "completed" as const,
          competitionPhase: historyEntry.session.competitionPhase,
          reasons: [],
        };
      }

      const alreadyPassed = dayOfWeek < todayDow;
      const mission = missionByDay.get(dayOfWeek) ?? null;

      if (!mission) {
        const missedPastTrainingDay = alreadyPassed;
        return {
          dayOfWeek,
          dayLabel,
          mission: null,
          sessionTitle: null,
          sessionFocus: null,
          recoveryHint: missedPastTrainingDay
            ? null
            : buildRecoveryDayHint(progress.sessionHistory),
          exerciseCount: 0,
          duration: 0,
          exercises: [],
          status: missedPastTrainingDay ? ("skipped" as const) : ("rest" as const),
          reasons: missedPastTrainingDay
            ? ["Missed — work rolled forward to remaining training days."]
            : ["No remaining missions this week."],
        };
      }

      const status: WeekPlanDayStatus =
        dayOfWeek === todayDow
          ? "today"
          : alreadyPassed
            ? "skipped"
            : "scheduled";

      const planned = buildPlannedDay({
        foundationSessionsCompleted,
        now: status === "today" ? now : addDays(weekStart, dayOfWeek),
        athlete,
        state,
        progress,
        mission,
        status,
        deprioritizeExerciseIds: new Set(weekUsedExerciseIds),
        buildContext: {
          blockContext: {
            weekInBlock: weekNumber,
            weekOffset,
            totalBlockWeeks: ctx.totalBlockWeeks ?? 4,
            trainingDayIndex,
            dayOfWeek,
          },
          competition,
        },
        patternStress: weekPatternStress,
        trainingDayIndex,
        dayOfWeek,
      });

      if (status !== "skipped" && planned.exercises.some(e => e.isStarter && !e.isRamp)) foundationSessionsCompleted++;
      for (const id of planned.usedExerciseIds) {
        weekUsedExerciseIds.add(id);
      }
      weekPatternStress = mergePatternStress(
        weekPatternStress,
        patternStressForMission(planned.mission ?? mission)
      );

      const { usedExerciseIds: _used, ...dayPlan } = planned;
      return { dayOfWeek, dayLabel, ...dayPlan };
    }

    const mission = orderedMissions[projectedMissionIndex];
    if (!mission) {
      return {
        dayOfWeek,
        dayLabel,
        mission: null,
        sessionTitle: null,
        sessionFocus: null,
        recoveryHint: buildRecoveryDayHint(progress.sessionHistory),
        exerciseCount: 0,
        duration: 0,
        exercises: [],
        status: "rest" as const,
        reasons: ["No mission scheduled."],
      };
    }

    projectedMissionIndex += 1;
    const projectedDayIndex = trainingDays.indexOf(dayOfWeek);
    const planned = buildPlannedDay({
      foundationSessionsCompleted,
      now: addDays(weekStart, dayOfWeek),
      athlete,
      state,
      progress,
      mission,
      status: "projected",
      reasons: [`Projected week ${weekNumber}`],
      deprioritizeExerciseIds: new Set(weekUsedExerciseIds),
      buildContext: {
        blockContext: {
          weekInBlock: weekNumber,
          weekOffset,
          totalBlockWeeks: ctx.totalBlockWeeks ?? 4,
          trainingDayIndex: projectedDayIndex,
          dayOfWeek,
        },
        competition,
      },
      patternStress: weekPatternStress,
      trainingDayIndex: projectedDayIndex,
      dayOfWeek,
    });

    if (planned.exercises.some(e => e.isStarter && !e.isRamp)) foundationSessionsCompleted++;
    for (const id of planned.usedExerciseIds) {
      weekUsedExerciseIds.add(id);
    }
    weekPatternStress = mergePatternStress(
      weekPatternStress,
      patternStressForMission(mission)
    );

    const { usedExerciseIds: _used, ...dayPlan } = planned;
    return { dayOfWeek, dayLabel, ...dayPlan };
  });

  if (competition) {
    reasons.push(
      `${isCurrentWeek ? "Competition prep" : "Projected phase"}: ${competition.label} — ${competition.phase} phase (${competition.weeksOut} week(s) out).`
    );
  } else if (!isCurrentWeek) {
    reasons.push(`Projected training week ${weekNumber} based on your goals and schedule.`);
  }

  return {
    weekNumber,
    weekOffset,
    weekLabel: formatWeekLabel(weekStart),
    weekStart: weekStart.toISOString(),
    weekEnd: weekEnd.toISOString(),
    isCurrentWeek,
    trainingDays,
    days,
    skippedObjectives: isCurrentWeek
      ? progress.objectives.filter((o) => o.status === "deferred").map((o) => o.id)
      : [],
    reasons,
  };
}

export function buildTrainingBlockPlan({
  athlete,
  state,
  progress,
  now = new Date(),
}: {
  athlete: Athlete;
  state: AthleteState;
  progress: AthleteProgress;
  now?: Date;
}): TrainingBlockPlan {
  const totalWeeks = resolveBlockWeekCount(progress, now);
  const currentWeekStart = startOfWeek(now);
  const blockReasons: string[] = [];
  const blockUsedExerciseIds = new Set<string>();

  const currentWeek = buildWeekPlanFromContext({
    athlete,
    state,
    progress,
    weekStart: currentWeekStart,
    weekOffset: 0,
    weekNumber: 1,
    isCurrentWeek: true,
    now,
    totalBlockWeeks: totalWeeks,
    blockUsedExerciseIds,
  });

  for (const day of currentWeek.days) {
    for (const exercise of day.exercises) {
      blockUsedExerciseIds.add(exercise.id);
    }
  }

  const weeks: WeekPlan[] = [currentWeek];

  const assignedIds = new Set(
    currentWeek.days
      .filter((day) => day.mission)
      .map((day) => day.mission!.id)
  );

  let missionQueue = sortedObjectives(progress.objectives).filter(
    (objective) => !assignedIds.has(objective.id)
  );

  let plannedSessionsBeforeWeek = currentWeek.days.filter(day =>
    (day.status === "today" || day.status === "scheduled") && day.exercises.some(e => e.isStarter && !e.isRamp)
  ).length;
  const sessionsPerWeek = athlete.trainingDays.length;
  let previousPhase = activeCompetitionTarget(progress.onboarding?.competition, now)?.phase;

  for (let offset = 1; offset < totalWeeks; offset += 1) {
    const weekStart = addWeeks(currentWeekStart, offset);
    const competition = competitionForPlannedWeek(
      progress.onboarding?.competition, weekStart, athlete.trainingDays, now, false
    );
    // The queue is a preview, not persisted objective debt. Refill on a
    // phase transition so obsolete competition priorities cannot leak into
    // the next phase or ordinary post-event training.
    if (competition?.phase !== previousPhase) {
      missionQueue = refillWeeklyMissions(athlete, competition);
    }
    previousPhase = competition?.phase;

    const pulled = pullMissions(missionQueue, sessionsPerWeek, () =>
      refillWeeklyMissions(athlete, competition)
    );
    missionQueue = pulled.queue;

    const weekPlan = buildWeekPlanFromContext({
      athlete,
      state,
      progress,
      weekStart,
      weekOffset: offset,
      weekNumber: offset + 1,
      isCurrentWeek: false,
      now,
      missionAssignments: pulled.missions,
      plannedSessionsBeforeWeek,
      totalBlockWeeks: totalWeeks,
      blockUsedExerciseIds,
    });

    for (const day of weekPlan.days) {
      for (const exercise of day.exercises) {
        blockUsedExerciseIds.add(exercise.id);
      }
    }

    plannedSessionsBeforeWeek += weekPlan.days.filter(day => day.status === "projected" && day.exercises.some(e => e.isStarter && !e.isRamp)).length;
    weeks.push(weekPlan);
  }

  const competition = activeCompetitionTarget(progress.onboarding?.competition, now);
  if (competition) {
    blockReasons.push(
      `Training block runs ${totalWeeks} weeks toward ${competition.label} on ${new Date(competition.date).toLocaleDateString("en-GB", { month: "short", day: "numeric", year: "numeric" })}.`
    );
  } else {
    blockReasons.push(
      `Showing ${totalWeeks}-week projected block · ${sessionsPerWeek} sessions per week.`
    );
  }

  blockReasons.push(
    ...currentWeek.reasons.filter((reason) => reason.startsWith("Competition prep"))
  );

  return {
    blockTitle: buildBlockTitle(totalWeeks, competition),
    totalWeeks,
    sessionsPerWeek,
    weeks,
    reasons: blockReasons,
  };
}

export function applyTrainingDayChange(
  progress: AthleteProgress,
  athlete: Athlete,
  newTrainingDays: number[],
  options?: { state?: AthleteState; now?: Date }
): { athlete: Athlete; progress: AthleteProgress; reasons: string[] } {
  const sorted = [...new Set(newTrainingDays)].sort((a, b) => a - b);
  progress = recordMissedScheduledSessions(progress, options?.now ?? new Date());
  const adjustment = adjustScheduleForTrainingDays({
    athlete,
    progress,
    newTrainingDays: sorted,
    previousTrainingDays: athlete.trainingDays,
    state: options?.state,
    now: options?.now,
  });

  return {
    athlete: {
      ...athlete,
      trainingDays: sorted,
      availableDays: Math.min(5, Math.max(3, sorted.length)) as 3 | 4 | 5,
    },
    progress: {
      ...progress,
      objectives: adjustment.objectives,
      weekSchedule: adjustment.weekSchedule,
      onboarding: progress.onboarding
        ? { ...progress.onboarding, trainingDays: sorted }
        : progress.onboarding,
    },
    reasons: adjustment.reasons,
  };
}
