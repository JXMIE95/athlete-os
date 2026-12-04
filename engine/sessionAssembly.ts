import type { Athlete, Goal } from "../types/athlete";

import type { TrainingObjective } from "../types/objectives";

import type { SessionExercise } from "../types/sessionExercise";

import type { SessionPhase } from "../types/sessionPhase";

import type { SessionNarrative } from "../types/blockSession";

import type { SessionBuildContext } from "../types/blockSession";

import type { AthleteState } from "../types/state";

import type { ReadinessReport } from "./readiness";

import {

  buildUniversalPrepBlock,

  inferPrimaryPatterns,

} from "./prepBlockEngine";

import { insertRampSets } from "./rampSetEngine";



const GOAL_NARRATIVE: Record<Goal, string> = {

  athletic_performance:

    "Speed, agility, and power work are included because your goal is athletic performance — not just gym strength.",

  lose_fat:

    "Conditioning density is elevated to support fat loss while preserving strength.",

  build_muscle:

    "Accessory volume and hypertrophy intent are prioritised for muscle growth.",

  mobility:

    "Extra mobility and tissue prep are built in to support your movement quality goal.",

  conditioning:

    "Aerobic and work-capacity work leads today's structure.",

};



function phaseForCategory(

  category: SessionExercise["exercise"]["category"],

  isFirstPower: boolean

): SessionPhase {

  switch (category) {

    case "warmup":

      return "activate";

    case "mobility":

      return "mobilize";

    case "skill":

      return "potentiate";

    case "power":

      return isFirstPower ? "potentiate" : "train";

    case "strength":

      return "train";

    case "accessory":

      return "accessory";

    case "conditioning":

      return "conditioning";

    default:

      return "train";

  }

}



function tagWorkoutPhases(exercises: SessionExercise[]): SessionExercise[] {

  let seenPower = false;



  return exercises.map((entry) => {

    if (entry.sessionPhase || entry.rampSet) return entry;



    const isFirstPower =

      entry.exercise.category === "power" && !seenPower;

    if (entry.exercise.category === "power") seenPower = true;



    return {

      ...entry,

      sessionPhase: phaseForCategory(entry.exercise.category, isFirstPower),

    };

  });

}



// RULE: PW-001 — preserve relative order within each group.
export function orderFreshPower(exercises: SessionExercise[]): SessionExercise[] {
  const priority = (entry: SessionExercise): number => {
    if (entry.sessionPhase === "recovery") return 3;
    if (entry.exercise.category === "warmup" ||
        ["raise", "activate", "mobilize"].includes(entry.sessionPhase ?? "")) return 0;
    if (entry.exercise.category === "power" || entry.exercise.category === "skill" ||
        entry.exercise.movementPattern === "sprint") return 1;
    return 2;
  };
  return [...exercises].sort((a, b) => priority(a) - priority(b));
}

function dedupeExercises(exercises: SessionExercise[]): SessionExercise[] {

  const seen = new Set<string>();

  const result: SessionExercise[] = [];



  for (const entry of exercises) {

    const key = entry.rampSet ? entry.id : entry.exercise.id;

    if (seen.has(key)) continue;

    seen.add(key);

    result.push(entry);

  }



  return result;

}



function buildSessionNarrative(

  athlete: Athlete,

  mission: TrainingObjective,

  readiness: ReadinessReport,

  prepFocus: string,

  buildContext?: SessionBuildContext,

  meta?: { archetypeNote?: string; phaseNote?: string }

): SessionNarrative {

  const primaryGoal = athlete.goals[0];

  const headline = `Today's mission: ${mission.name}. Readiness ${readiness.score}/100 (${readiness.status}).`;



  const narrative: SessionNarrative = {

    headline,

    goalNote: primaryGoal ? GOAL_NARRATIVE[primaryGoal] : undefined,

  };



  if (prepFocus) {

    narrative.headline += ` Prep focus: ${prepFocus}.`;

  }



  if (meta?.archetypeNote) {

    narrative.archetypeNote = meta.archetypeNote;

  }



  if (meta?.phaseNote) {

    narrative.phaseNote = meta.phaseNote;

  } else if (buildContext?.competition) {

    narrative.phaseNote = `${buildContext.competition.label} prep — ${buildContext.competition.phase} phase.`;

  }



  if (buildContext?.blockContext) {

    narrative.blockWeekNote = `Week ${buildContext.blockContext.weekInBlock} of ${buildContext.blockContext.totalBlockWeeks} in your training block.`;

  }



  return narrative;

}



function narrativeToIntro(narrative: SessionNarrative): string {

  return [

    narrative.headline,

    narrative.goalNote,

    narrative.archetypeNote,

    narrative.phaseNote,

    narrative.blockWeekNote,

  ]

    .filter(Boolean)

    .join(" ");

}



export function assembleSessionExercises({

  exercises,

  athlete,

  state,

  readiness,

  mission,

  painActivation = [],

  buildContext,

  blueprintMeta,

}: {

  exercises: SessionExercise[];

  athlete: Athlete;

  state: AthleteState;

  readiness: ReadinessReport;

  mission: TrainingObjective;

  painActivation?: SessionExercise[];

  buildContext?: SessionBuildContext;

  blueprintMeta?: { archetypeNote?: string; phaseNote?: string };

}): {

  exercises: SessionExercise[];

  reasons: string[];

  sessionIntro: string;

  prepFocus: string;

  sessionNarrative: SessionNarrative;

} {

  const reasons: string[] = [];

  const painIds = new Set(painActivation.map((e) => e.exercise.id));



  const tagged = tagWorkoutPhases(exercises);

  const primaryPatterns = inferPrimaryPatterns(tagged);



  const prep = buildUniversalPrepBlock({

    athlete,

    state,

    readiness,

    primaryPatterns,

    excludeIds: painIds,

  });

  reasons.push(...prep.reasons);



  const painTagged = painActivation.map((entry) => ({

    ...entry,

    sessionPhase: "activate" as SessionPhase,

  }));



  let combined = [

    ...prep.exercises,

    ...painTagged,

    ...tagged.filter((e) => !painIds.has(e.exercise.id)),

  ];



  combined = orderFreshPower(dedupeExercises(combined));



  const ramped = insertRampSets(combined, athlete, state, readiness);

  combined = ramped.exercises;

  reasons.push(...ramped.reasons);



  const sessionNarrative = buildSessionNarrative(

    athlete,

    mission,

    readiness,

    prep.prepFocus,

    buildContext,

    blueprintMeta

  );



  return {

    exercises: combined,

    reasons,

    sessionIntro: narrativeToIntro(sessionNarrative),

    prepFocus: prep.prepFocus,

    sessionNarrative,

  };

}



export function assembleFoundationSessionExercises({

  exercises,

  athlete,

  state,

  readiness,

  mission,

  painActivation = [],

}: {

  exercises: SessionExercise[];

  athlete: Athlete;

  state: AthleteState;

  readiness: ReadinessReport;

  mission: TrainingObjective;

  painActivation?: SessionExercise[];

}): {

  exercises: SessionExercise[];

  reasons: string[];

  sessionIntro: string;

  prepFocus: string;

  sessionNarrative: SessionNarrative;

} {

  const reasons: string[] = [];

  const painIds = new Set(painActivation.map((e) => e.exercise.id));



  const tagged = exercises.map((entry) => {

    if (entry.foundationSlot) {

      const phase: SessionPhase =

        entry.exercise.category === "warmup" ||

        entry.exercise.category === "mobility"

          ? entry.exercise.movementPattern === "locomotion"

            ? "raise"

            : "activate"

          : entry.exercise.category === "conditioning"

            ? "conditioning"

            : entry.exercise.category === "strength" ||

                entry.exercise.category === "power"

              ? "train"

              : "recovery";

      return { ...entry, sessionPhase: phase };

    }

    return entry;

  });



  const hasRaise = tagged.some((e) => e.sessionPhase === "raise");

  const primaryPatterns = inferPrimaryPatterns(tagged);



  const prep = buildUniversalPrepBlock({

    athlete,

    state,

    readiness,

    primaryPatterns,

    excludeIds: new Set([

      ...tagged.map((e) => e.exercise.id),

      ...painIds,

    ]),

  });



  const extraPrep = hasRaise ? prep.exercises.slice(1) : prep.exercises;

  if (extraPrep.length > 0) {

    reasons.push(

      `Foundation Week — ${extraPrep.length} additional prep drill(s) after starter path.`

    );

    reasons.push(...prep.reasons.slice(1));

  }



  const painTagged = painActivation.map((entry) => ({

    ...entry,

    sessionPhase: "activate" as SessionPhase,

  }));



  let combined = [...tagged, ...extraPrep, ...painTagged];

  combined = orderFreshPower(dedupeExercises(combined));



  const ramped = insertRampSets(combined, athlete, state, readiness);

  combined = ramped.exercises;

  reasons.push(...ramped.reasons);



  const prepFocus = prep.prepFocus || "Foundation Week gold-standard path";

  const sessionNarrative: SessionNarrative = {

    headline: `Foundation Week — ${mission.name}. Readiness ${readiness.score}/100 (${readiness.status}).`,

    goalNote:

      "Gold-standard starter exercises are pinned while you build baseline positions.",

    blockWeekNote: "Week 1 foundation — complexity increases after this block.",

  };



  return {

    exercises: combined,

    reasons,

    sessionIntro: narrativeToIntro(sessionNarrative),

    prepFocus,

    sessionNarrative,

  };

}


