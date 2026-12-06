import { recordMissedScheduledSessions } from "./missedSessionEvents";
import { missionCompletionRate } from "./sessionProgressUpdates";
import { sessionsCompletedThisWeek, startOfWeek, sessionByTrainingDay } from "../lib/weekBounds";
import { orderMissionsForRemainingWeek } from "./weekMissionOrdering";
import { debtBoostForObjective } from "./trainingDebtEngine";
import type { TrainingDebt } from "../types/trainingDebt";
import type { Goal } from "../types/athlete";

import type { TrainingObjective } from "../types/objectives";

import { activeCompetitionTarget } from "../types/competition";
import type { CompetitionPhase, CompetitionTarget } from "../types/competition";

import type { AthleteProgress } from "../types/athleteProgress";

import type { Athlete } from "../types/athlete";

import type { CompletedSessionResult } from "../types/sessionResult";

import { WEEKLY_OBJECTIVES } from "../data/objectives";



export const GOAL_DISPLAY_NAMES: Record<Goal, string> = {

  athletic_performance: "Athletic performance",

  build_muscle: "Build muscle",

  lose_fat: "Lose fat",

  mobility: "Mobility",

  conditioning: "Conditioning",

};



const GOAL_TOP_OBJECTIVE: Record<Goal, string> = {

  athletic_performance: "power",

  build_muscle: "upper-strength",

  lose_fat: "zone-2",

  mobility: "mobility",

  conditioning: "zone-2",

};



/** Core weekly missions per goal — objectives outside this set are excluded. */

const GOAL_CORE_OBJECTIVES: Record<Goal, string[]> = {

  athletic_performance: [

    "power",

    "lower-force",

    "upper-strength",

    "zone-2",

    "mobility",

  ],

  build_muscle: ["upper-strength", "lower-force", "power", "mobility"],

  lose_fat: ["zone-2", "lower-force", "upper-strength", "mobility"],

  mobility: ["mobility", "zone-2", "lower-force"],

  conditioning: ["zone-2", "lower-force", "upper-strength", "power"],

};



const GOAL_OBJECTIVE_NAMES: Partial<

  Record<Goal, Partial<Record<string, string>>>

> = {

  athletic_performance: {

    power: "Speed & Explosive Power",

    "lower-force": "Lower Body Force",

    "upper-strength": "Upper Body Strength",

    "zone-2": "Aerobic Base",

    mobility: "Movement Prep & Mobility",

  },

  build_muscle: {

    "upper-strength": "Upper Hypertrophy",

    "lower-force": "Lower Hypertrophy",

    power: "Power & Explosiveness",

    mobility: "Tissue Quality & ROM",

  },

  lose_fat: {

    "zone-2": "Fat Loss Conditioning",

    "lower-force": "Lower Strength (MEV)",

    "upper-strength": "Upper Strength (MEV)",

    mobility: "Recovery & Mobility",

  },

  mobility: {

    mobility: "Mobility & Tissue Quality",

    "zone-2": "Easy Aerobic Flush",

    "lower-force": "Gentle Lower Strength",

  },

  conditioning: {

    "zone-2": "Aerobic Engine",

    "lower-force": "Strength Support (Lower)",

    "upper-strength": "Strength Support (Upper)",

    power: "Power & Speed",

  },

};



const GOAL_WEIGHTS: Record<

  Goal,

  Partial<Record<string, { priority: number; urgency: number }>>

> = {

  athletic_performance: {

    power: { priority: 100, urgency: 95 },

    "lower-force": { priority: 95, urgency: 90 },

    "upper-strength": { priority: 80, urgency: 75 },

    "zone-2": { priority: 60, urgency: 55 },

    mobility: { priority: 65, urgency: 60 },

  },

  build_muscle: {

    "upper-strength": { priority: 100, urgency: 90 },

    "lower-force": { priority: 95, urgency: 85 },

    power: { priority: 55, urgency: 50 },

    "zone-2": { priority: 45, urgency: 40 },

    mobility: { priority: 70, urgency: 65 },

  },

  lose_fat: {

    "zone-2": { priority: 100, urgency: 95 },

    "lower-force": { priority: 75, urgency: 70 },

    "upper-strength": { priority: 70, urgency: 65 },

    mobility: { priority: 80, urgency: 75 },

    power: { priority: 35, urgency: 30 },

  },

  mobility: {

    mobility: { priority: 100, urgency: 95 },

    "zone-2": { priority: 65, urgency: 60 },

    "lower-force": { priority: 55, urgency: 50 },

    "upper-strength": { priority: 45, urgency: 40 },

    power: { priority: 30, urgency: 25 },

  },

  conditioning: {

    "zone-2": { priority: 100, urgency: 95 },

    power: { priority: 75, urgency: 70 },

    "lower-force": { priority: 70, urgency: 65 },

    mobility: { priority: 60, urgency: 55 },

    "upper-strength": { priority: 55, urgency: 50 },

  },

};



const COMPETITION_WEIGHTS: Partial<

  Record<CompetitionTarget["type"], Partial<Record<string, { priority: number; urgency: number }>>>

> = {

  hyrox: {

    "zone-2": { priority: 100, urgency: 95 },

    power: { priority: 90, urgency: 85 },

    "lower-force": { priority: 85, urgency: 80 },

    "upper-strength": { priority: 75, urgency: 70 },

  },

  marathon: {

    "zone-2": { priority: 100, urgency: 98 },

    mobility: { priority: 80, urgency: 75 },

    "lower-force": { priority: 60, urgency: 55 },

    power: { priority: 30, urgency: 25 },

  },

  half_marathon: {

    "zone-2": { priority: 100, urgency: 95 },

    power: { priority: 55, urgency: 50 },

    "lower-force": { priority: 65, urgency: 60 },

  },

  "10k": {

    "zone-2": { priority: 95, urgency: 90 },

    power: { priority: 85, urgency: 80 },

    "lower-force": { priority: 60, urgency: 55 },

  },

  "5k": {

    power: { priority: 95, urgency: 90 },

    "zone-2": { priority: 80, urgency: 75 },

    "lower-force": { priority: 55, urgency: 50 },

  },

  powerlifting: {

    "lower-force": { priority: 100, urgency: 98 },

    "upper-strength": { priority: 95, urgency: 90 },

    power: { priority: 50, urgency: 45 },

    mobility: { priority: 70, urgency: 65 },

  },

  weightlifting: {

    power: { priority: 100, urgency: 98 },

    "lower-force": { priority: 85, urgency: 80 },

    mobility: { priority: 75, urgency: 70 },

  },

  mma: {

    "zone-2": { priority: 95, urgency: 90 },

    power: { priority: 90, urgency: 85 },

    "lower-force": { priority: 80, urgency: 75 },

  },

  boxing: {

    "zone-2": { priority: 95, urgency: 90 },

    power: { priority: 88, urgency: 83 },

    mobility: { priority: 70, urgency: 65 },

  },

  basketball: {

    power: { priority: 100, urgency: 95 },

    "lower-force": { priority: 85, urgency: 80 },

    "zone-2": { priority: 65, urgency: 60 },

  },

  sprint_100m: {

    power: { priority: 100, urgency: 98 },

    mobility: { priority: 70, urgency: 65 },

    "lower-force": { priority: 60, urgency: 55 },

  },

};



const PHASE_MODIFIERS: Record<

  CompetitionPhase,

  Partial<Record<string, { priorityDelta: number; urgencyDelta: number }>>

> = {

  base: {},

  build: {

    power: { priorityDelta: 5, urgencyDelta: 5 },

    "lower-force": { priorityDelta: 5, urgencyDelta: 5 },

  },

  peak: {

    power: { priorityDelta: 15, urgencyDelta: 20 },

    "lower-force": { priorityDelta: 10, urgencyDelta: 15 },

    "zone-2": { priorityDelta: -10, urgencyDelta: -10 },

  },

  taper: {

    power: { priorityDelta: -15, urgencyDelta: -20 },

    "lower-force": { priorityDelta: -10, urgencyDelta: -15 },

    mobility: { priorityDelta: 20, urgencyDelta: 25 },

    "zone-2": { priorityDelta: -20, urgencyDelta: -25 },

  },

};



const MIN_ROSTER_PRIORITY = 45;



function resolveObjectiveIdsForGoals(goals: Goal[]): Set<string> {

  const ids = new Set<string>();

  for (const goal of goals) {

    for (const id of GOAL_CORE_OBJECTIVES[goal] ?? []) {

      ids.add(id);

    }

  }

  return ids;

}



function goalAdaptedName(

  objectiveId: string,

  templateName: string,

  primaryGoal: Goal

): string {

  return GOAL_OBJECTIVE_NAMES[primaryGoal]?.[objectiveId] ?? templateName;

}



export function sortObjectivesByPriority(

  objectives: TrainingObjective[]

): TrainingObjective[] {

  return [...objectives].sort(

    (a, b) => b.priority + b.urgency - (a.priority + a.urgency)

  );

}



export function buildWeeklyObjectivesFromGoals(

  goals: Goal[],

  competition?: CompetitionTarget

): TrainingObjective[] {

  const primary = goals[0] ?? "athletic_performance";

  const weights: Record<string, { priority: number; urgency: number }> = {};

  const rosterIds = resolveObjectiveIdsForGoals(goals.length ? goals : [primary]);



  for (const [id, w] of Object.entries(GOAL_WEIGHTS[primary])) {

    if (w) weights[id] = { priority: w.priority, urgency: w.urgency };

  }



  for (const goal of goals.slice(1)) {

    for (const [id, w] of Object.entries(GOAL_WEIGHTS[goal])) {

      if (!w) continue;

      const current = weights[id];

      if (!current) {

        weights[id] = { priority: w.priority - 10, urgency: w.urgency - 10 };

      } else {

        weights[id] = {

          priority: Math.max(current.priority, w.priority - 10),

          urgency: Math.max(current.urgency, w.urgency - 10),

        };

      }

      rosterIds.add(id);

    }

  }



  if (competition) {

    const compWeights = COMPETITION_WEIGHTS[competition.type];

    if (compWeights) {

      for (const [id, w] of Object.entries(compWeights)) {

        if (w) {

          weights[id] = { priority: w.priority, urgency: w.urgency };

          rosterIds.add(id);

        }

      }

    }

    for (const [id, mod] of Object.entries(PHASE_MODIFIERS[competition.phase])) {

      if (weights[id] && mod) {

        weights[id] = {

          priority: weights[id].priority + mod.priorityDelta,

          urgency: weights[id].urgency + mod.urgencyDelta,

        };

      }

    }

  }



  return sortObjectivesByPriority(

    [...rosterIds]

      .filter((id) => {

        const weight = weights[id];

        return weight && weight.priority >= MIN_ROSTER_PRIORITY;

      })

      .map((id) => {

        const template = WEEKLY_OBJECTIVES.find((objective) => objective.id === id)!;

        const w = weights[id]!;

        return {

          ...template,

          name: goalAdaptedName(id, template.name, primary),

          priority: Math.min(100, Math.max(1, w.priority)),

          urgency: Math.min(100, Math.max(1, w.urgency)),

          status: "pending" as const,

        };

      })

  );

}



export function assignWeeklyObjectiveSlots(

  objectives: TrainingObjective[],

  trainingDaysPerWeek: number,

  sessionHistory: CompletedSessionResult[],

  now = new Date(),
  trainingDebt: TrainingDebt[] = []

): TrainingObjective[] {

  // DT-040: prioritise neglected eligible missions without increasing session volume.
  const lastExposure = (id: string) => sessionHistory.filter(entry => entry.objectiveId === id && missionCompletionRate(entry) >= 0.7 && Date.parse(entry.completedAt) <= now.getTime()).sort((a,b) => Date.parse(b.completedAt) - Date.parse(a.completedAt))[0]?.completedAt;
  const debtBoost = (id: string) => {
    const last = lastExposure(id);
    const days = last ? Math.max(0, (now.getTime() - Date.parse(last)) / 86400000) : 28;
    return Math.min(150, Math.max(0, days - 7) * 8);
  };
  const sorted = [...objectives].sort((a,b) =>
    b.priority + b.urgency + debtBoost(b.id) + debtBoostForObjective(b.id, trainingDebt) - a.priority - a.urgency - debtBoost(a.id) - debtBoostForObjective(a.id, trainingDebt));

  const slotsRemaining = Math.max(

    0,

    trainingDaysPerWeek - sessionsCompletedThisWeek(sessionHistory, now).length

  );



  let pendingSlots = 0;



  return sorted.map((objective) => {

    if (objective.status === "completed" || objective.status === "dropped") return objective;



    if (pendingSlots < slotsRemaining) {

      pendingSlots += 1;

      return { ...objective, status: "pending" as const };

    }



    return { ...objective, status: "deferred" as const };

  });

}



export function syncObjectivesWithGoals(

  current: TrainingObjective[],

  goals: Goal[],

  competition?: CompetitionTarget,

  options?: {

    trainingDaysPerWeek?: number;

    sessionHistory?: CompletedSessionResult[];
    trainingDebt?: TrainingDebt[];

    now?: Date;

  }

): TrainingObjective[] {

  const weighted = buildWeeklyObjectivesFromGoals(goals, competition);

  const statusById = new Map(

    current.map((objective) => [objective.id, objective.status])

  );



  let objectives = weighted.map((objective) => ({

    ...objective,

    status: statusById.get(objective.id) ?? ("pending" as const),

  }));



  if (options?.trainingDaysPerWeek !== undefined) {

    objectives = assignWeeklyObjectiveSlots(

      objectives,

      options.trainingDaysPerWeek,

      options.sessionHistory ?? [],

      options.now,
      options.trainingDebt

    );

  }



  return sortObjectivesByPriority(objectives);

}



export function objectivesNeedGoalSync(

  objectives: TrainingObjective[],

  goals: Goal[],

  competition?: CompetitionTarget

): boolean {

  const expected = buildWeeklyObjectivesFromGoals(goals, competition);

  const currentIds = new Set(

    objectives

      .filter((objective) => objective.status !== "dropped")

      .map((objective) => objective.id)

  );



  if (expected.length !== currentIds.size) return true;



  return expected.some((expectedObjective) => {

    const current = objectives.find(

      (objective) => objective.id === expectedObjective.id

    );

    if (!current) return true;

    return (

      current.priority !== expectedObjective.priority ||

      current.urgency !== expectedObjective.urgency ||

      current.name !== expectedObjective.name

    );

  });

}



export function needsWeeklyObjectiveRefresh(

  sessionHistory: CompletedSessionResult[],

  objectives: TrainingObjective[],

  now = new Date()

): boolean {

  const active = objectives.filter(

    (objective) =>

      objective.status === "pending" || objective.status === "deferred"

  );

  // Do not reload completed missions within the same week.



  const lastSession = sessionHistory.filter(entry => Number.isFinite(Date.parse(entry.completedAt)) && Date.parse(entry.completedAt) <= now.getTime() && !entry.session.isRecoverySession && entry.objectiveId !== "recovery-movement").sort((a,b) => Date.parse(b.completedAt) - Date.parse(a.completedAt))[0];

  if (!lastSession) return false;



  const currentWeek = startOfWeek(now).getTime();

  const lastWeek = startOfWeek(new Date(lastSession.completedAt)).getTime();



  if (currentWeek > lastWeek) {

    return true;

  }



  return false;

}



export function goalObjectiveSummary(goals: Goal[]): string {

  const primary = goals[0] ?? "athletic_performance";

  const topId = GOAL_TOP_OBJECTIVE[primary];

  const expected = buildWeeklyObjectivesFromGoals(goals);

  const top = expected.find((objective) => objective.id === topId);

  return `${GOAL_DISPLAY_NAMES[primary]} program — ${top?.name ?? "goal-led missions"} leads your week.`;

}



export function ensureWeeklyObjectives(

  progress: AthleteProgress,

  athlete: Athlete,

  now = new Date()

): { progress: AthleteProgress; reasons: string[]; changed: boolean } {

  const recorded = recordMissedScheduledSessions(progress, now);
  const missedChanged = recorded !== progress;
  progress = recorded;
  const reasons: string[] = missedChanged ? ["Missed scheduled training recorded — priority carried forward without adding volume."] : [];

  const competition = activeCompetitionTarget(progress.onboarding?.competition, now);

  const trainingDays = Math.max(2, athlete.trainingDays.length);

  const slotOptions = {

    trainingDaysPerWeek: trainingDays,

    sessionHistory: progress.sessionHistory,
    trainingDebt: progress.trainingDebt,

    now,

  };



  let objectives = progress.objectives;
  let trainingDebt = progress.trainingDebt;

  let changed = missedChanged;

  let weekSchedule = progress.weekSchedule;
  const weekStartIso = startOfWeek(now).toISOString();
  if (weekSchedule && weekSchedule.weekStart !== weekStartIso) {
    weekSchedule = undefined;
    changed = true;
  }



  if (progress.objectiveWeekStart ? progress.objectiveWeekStart !== weekStartIso : needsWeeklyObjectiveRefresh(progress.sessionHistory, objectives, now)) {

    // FM-031: carry missed planned missions forward as priority, never extra volume.
    const nextObjectives = buildWeeklyObjectivesFromGoals(athlete.goals, competition);
    const eligible = new Set(nextObjectives.map(o => o.id));
    trainingDebt = trainingDebt.filter(d => !d.resolved && eligible.has(d.objectiveId));
    for (const objective of objectives) {
      if (objective.status !== "pending" || !objective.canCarryForward || !eligible.has(objective.id)) continue;
      const existing = trainingDebt.find(d => d.objectiveId === objective.id);
      if (existing) continue;
      trainingDebt = [...trainingDebt, {
        id: `carry-${objective.id}-${weekStartIso}`,
        objectiveId: objective.id, amount: Math.round(objective.priority * 0.25),
        priority: objective.priority, createdWeek: Math.floor(now.getTime() / 604800000),
        reason: "carried_forward", resolved: false,
      }];
    }
    objectives = nextObjectives;

    objectives = assignWeeklyObjectiveSlots(

      objectives,

      trainingDays,

      progress.sessionHistory,

      now,
      trainingDebt

    );

    weekSchedule = undefined;

    reasons.push(

      `New training week — ${objectives.length} goal-specific missions loaded (${trainingDays} slots).`

    );

    changed = true;

  } else if (objectivesNeedGoalSync(objectives, athlete.goals, competition)) {

    objectives = syncObjectivesWithGoals(

      objectives,

      athlete.goals,

      competition,

      slotOptions

    );

    reasons.push(

      `Weekly missions updated for ${GOAL_DISPLAY_NAMES[athlete.goals[0] ?? "athletic_performance"].toLowerCase()}.`

    );

    changed = true;

  } else {

    const slotted = assignWeeklyObjectiveSlots(

      objectives,

      trainingDays,

      progress.sessionHistory,

      now,
      trainingDebt

    );

    changed = changed || slotted.some(

      (objective, index) => objective.status !== objectives.find(o => o.id === objective.id)?.status

    );

    objectives = sortObjectivesByPriority(slotted);

  }



  // Save the first actual plan of the week, not just plans edited manually.
  // Never assign a historical day retroactively: that would fabricate misses.
  if (!weekSchedule) {
    const days = [...new Set(athlete.trainingDays)].filter(day => Number.isInteger(day) && day >= now.getDay() && day <= 6 &&
      !sessionByTrainingDay(progress.sessionHistory, day, now)).sort((a,b) => a-b);
    const slots = Math.min(days.length, Math.max(0, trainingDays - sessionsCompletedThisWeek(progress.sessionHistory, now).length));
    const ordered = orderMissionsForRemainingWeek(objectives, slots, { competition });
    weekSchedule = { weekStart: weekStartIso, updatedAt: now.toISOString(), coachNotes: [],
      assignments: ordered.map((mission, index) => ({ dayOfWeek: days[index], objectiveId: mission.id })) };
    changed = true;
  }

  return {

    progress: { ...progress, objectives, weekSchedule, trainingDebt, objectiveWeekStart: weekStartIso },

    reasons,

    changed: changed || progress.objectiveWeekStart !== weekStartIso,

  };

}



export function activeObjectivesForWeek(

  objectives: TrainingObjective[]

): TrainingObjective[] {

  return sortObjectivesByPriority(

    objectives.filter(

      (objective) =>

        objective.status === "pending" || objective.status === "completed"

    )

  );

}



export function queuedObjectivesForWeek(

  objectives: TrainingObjective[]

): TrainingObjective[] {

  return sortObjectivesByPriority(

    objectives.filter((objective) => objective.status === "deferred")

  );

}


