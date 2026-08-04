import type { TrainingObjective } from "../types/objectives";
import type { SessionBlueprint, SessionComponent } from "../types/sessionBlueprint";
import type { BlockSessionContext } from "../types/blockSession";

type ArchetypeModifier = {
  label: string;
  note: string;
  apply: (components: SessionComponent[], mission: TrainingObjective) => SessionComponent[];
};

const POWER_ARCHETYPES: ArchetypeModifier[] = [
  {
    label: "Acceleration",
    note: "Block week emphasises first-step speed and drive-phase mechanics.",
    apply: (components) =>
      components.map((c) =>
        c.kind === "sprint" ? { ...c, optional: false, filler: false } : c
      ),
  },
  {
    label: "Max velocity",
    note: "Block week prioritises top-end speed and elastic rebound.",
    apply: (components) =>
      components.map((c) => {
        if (c.kind === "power" && c.movementPattern === "jump") {
          return { ...c, optional: false };
        }
        if (c.kind === "sprint") return { ...c, optional: true };
        return c;
      }),
  },
  {
    label: "Strength-power",
    note: "Block week pairs heavy force work with explosive contrast.",
    apply: (components) =>
      components.map((c) =>
        c.kind === "strength" || (c.kind === "power" && c.movementPattern === "jump")
          ? { ...c, optional: false }
          : c
      ),
  },
];

const LOWER_ARCHETYPES: ArchetypeModifier[] = [
  {
    label: "Squat emphasis",
    note: "Block week builds bilateral squat strength as the primary lower driver.",
    apply: (components) =>
      components.map((c) =>
        c.kind === "strength" && c.movementPattern === "squat"
          ? { ...c, optional: false }
          : c
      ),
  },
  {
    label: "Posterior chain",
    note: "Block week prioritises hinge and posterior chain robustness.",
    apply: (components) =>
      components.map((c) =>
        c.kind === "posterior_chain" ? { ...c, optional: false, filler: false } : c
      ),
  },
  {
    label: "Unilateral",
    note: "Block week shifts toward single-leg strength and balance.",
    apply: (components) =>
      components.map((c) =>
        c.kind === "single_leg" ? { ...c, optional: false, filler: false } : c
      ),
  },
];

const UPPER_ARCHETYPES: ArchetypeModifier[] = [
  {
    label: "Push emphasis",
    note: "Block week leads with horizontal and vertical push strength.",
    apply: (components) =>
      components.map((c) =>
        c.kind === "upper_push" ? { ...c, optional: false } : c
      ),
  },
  {
    label: "Pull emphasis",
    note: "Block week prioritises pulling volume and scapular control.",
    apply: (components) =>
      components.map((c) =>
        c.kind === "upper_pull" ? { ...c, optional: false } : c
      ),
  },
  {
    label: "Upper balance",
    note: "Block week balances push and pull with trunk stability work.",
    apply: (components) =>
      components.map((c) =>
        c.kind === "core" ? { ...c, optional: false, filler: false } : c
      ),
  },
];

const ZONE2_ARCHETYPES: ArchetypeModifier[] = [
  {
    label: "Aerobic base",
    note: "Block week stays in steady-state aerobic development.",
    apply: (components) => components,
  },
  {
    label: "Tempo intervals",
    note: "Block week adds controlled tempo work on top of aerobic base.",
    apply: (components) =>
      components.map((c) =>
        c.kind === "conditioning" ? { ...c, optional: false } : c
      ),
  },
  {
    label: "Speed endurance",
    note: "Block week introduces short speed bursts within aerobic sessions.",
    apply: (components) => {
      const hasSprint = components.some((c) => c.movementPattern === "sprint");
      if (hasSprint) return components;
      return [
        ...components,
        {
          kind: "sprint",
          movementPattern: "sprint",
          category: "skill",
          searchIntent: "improve_skill",
          optional: true,
        },
      ];
    },
  },
];

const MISSION_ARCHETYPES: Partial<Record<string, ArchetypeModifier[]>> = {
  power: POWER_ARCHETYPES,
  "lower-force": LOWER_ARCHETYPES,
  "upper-strength": UPPER_ARCHETYPES,
  "zone-2": ZONE2_ARCHETYPES,
};

export function resolveBlockArchetype(
  mission: TrainingObjective,
  blueprint: SessionBlueprint,
  blockContext?: BlockSessionContext
): { blueprint: SessionBlueprint; archetypeNote?: string } {
  if (!blockContext) return { blueprint };

  const archetypes = MISSION_ARCHETYPES[mission.id];
  if (!archetypes || archetypes.length === 0) return { blueprint };

  const index = (blockContext.weekInBlock - 1) % archetypes.length;
  const archetype = archetypes[index];
  const components = archetype.apply([...blueprint.components], mission);

  return {
    blueprint: {
      ...blueprint,
      name: `${blueprint.name} · ${archetype.label}`,
      components,
    },
    archetypeNote: archetype.note,
  };
}
