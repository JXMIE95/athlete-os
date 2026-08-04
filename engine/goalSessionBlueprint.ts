import type { Athlete, Goal } from "../types/athlete";

import type { TrainingObjective } from "../types/objectives";

import type { SessionBlueprint, SessionComponent } from "../types/sessionBlueprint";

import type { SessionBuildContext } from "../types/blockSession";

import { resolveBlockArchetype } from "./blockSessionArchetype";

import { applyCompetitionPhaseBlueprint } from "./competitionSessionBlueprint";



const ATHLETIC_PATTERNS = new Set([

  "sprint",

  "change_direction",

  "decelerate",

  "jump",

  "land",

]);



function hasPattern(

  components: SessionComponent[],

  pattern: SessionComponent["movementPattern"]

): boolean {

  return components.some((component) => component.movementPattern === pattern);

}



function insertAfterKind(

  components: SessionComponent[],

  afterKind: SessionComponent["kind"],

  additions: SessionComponent[]

): SessionComponent[] {

  const index = components.findIndex((component) => component.kind === afterKind);

  if (index < 0) return [...components, ...additions];



  const next = [...components];

  next.splice(index + 1, 0, ...additions);

  return next;

}



function athleticComponentsForMission(

  mission: TrainingObjective,

  existing: SessionComponent[]

): SessionComponent[] {

  const slots: SessionComponent[] = [];

  const powerOrLower =

    mission.id === "power" ||

    mission.id === "lower-force" ||

    mission.id === "upper-strength";



  if (powerOrLower || mission.id === "zone-2") {

    if (!hasPattern(existing, "sprint")) {

      slots.push({

        kind: "sprint",

        movementPattern: "sprint",

        category: "skill",

        searchIntent: "improve_skill",

        optional: mission.id === "upper-strength",

      });

    }

    if (!hasPattern(existing, "change_direction")) {

      slots.push({

        kind: "agility",

        movementPattern: "change_direction",

        category: "skill",

        searchIntent: "improve_skill",

        optional: mission.id !== "power",

      });

    }

  }



  if (powerOrLower && !hasPattern(existing, "decelerate")) {

    slots.push({

      kind: "power",

      movementPattern: "decelerate",

      category: "skill",

      searchIntent: "improve_skill",

      optional: true,

    });

  }



  return slots;

}



function goalAdjustments(

  goal: Goal,

  mission: TrainingObjective,

  components: SessionComponent[]

): SessionComponent[] {

  switch (goal) {

    case "athletic_performance": {

      const athletic = athleticComponentsForMission(mission, components);

      if (athletic.length === 0) return components;

      return insertAfterKind(components, "warmup", athletic);

    }

    case "lose_fat":

      return components.map((component) =>

        component.kind === "conditioning"

          ? { ...component, optional: false, filler: false }

          : component

      );

    case "build_muscle":

      return [

        ...components,

        {

          kind: "accessory",

          movementPattern: "push",

          category: "accessory",

          searchIntent: "build_muscle",

          filler: true,

        },

        {

          kind: "accessory",

          movementPattern: "pull",

          category: "accessory",

          searchIntent: "build_muscle",

          filler: true,

        },

      ];

    case "mobility":

      return [

        ...components,

        {

          kind: "mobility",

          movementPattern: "mobility",

          category: "mobility",

          searchIntent: "improve_mobility",

          filler: true,

        },

      ];

    case "conditioning":

      if (!hasPattern(components, "locomotion")) {

        return [

          ...components,

          {

            kind: "conditioning",

            movementPattern: "locomotion",

            category: "conditioning",

            searchIntent: "develop_capacity",

          },

        ];

      }

      return components;

    default:

      return components;

  }

}



function goalBlueprintName(primary: Goal | undefined, baseName: string): string {

  switch (primary) {

    case "athletic_performance":

      return `${baseName} · Athletic emphasis`;

    case "lose_fat":

      return `${baseName} · Fat loss emphasis`;

    case "build_muscle":

      return `${baseName} · Hypertrophy emphasis`;

    case "mobility":

      return `${baseName} · Mobility emphasis`;

    case "conditioning":

      return `${baseName} · Conditioning emphasis`;

    default:

      return baseName;

  }

}



export type ResolvedBlueprintMeta = {

  blueprint: SessionBlueprint;

  archetypeNote?: string;

  phaseNote?: string;

};



export function resolveSessionBlueprint(

  athlete: Athlete,

  mission: TrainingObjective,

  base: SessionBlueprint,

  buildContext?: SessionBuildContext

): ResolvedBlueprintMeta {

  let components = [...base.components];



  for (const goal of athlete.goals) {

    components = goalAdjustments(goal, mission, components);

  }



  let blueprint: SessionBlueprint = {

    ...base,

    name: goalBlueprintName(athlete.goals[0], base.name),

    components,

  };



  const archetype = resolveBlockArchetype(

    mission,

    blueprint,

    buildContext?.blockContext

  );

  blueprint = archetype.blueprint;



  const phased = applyCompetitionPhaseBlueprint(

    blueprint,

    mission,

    buildContext?.competition

  );

  blueprint = phased.blueprint;



  if (athlete.goals[0] === "athletic_performance") {

    const athleticCount = blueprint.components.filter((component) =>

      ATHLETIC_PATTERNS.has(component.movementPattern ?? "")

    ).length;

    if (athleticCount === 0) {

      blueprint = {

        ...blueprint,

        name: goalBlueprintName(athlete.goals[0], base.name),

      };

    }

  }



  return {

    blueprint,

    archetypeNote: archetype.archetypeNote,

    phaseNote: phased.phaseNote,

  };

}


