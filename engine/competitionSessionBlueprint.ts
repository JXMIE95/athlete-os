import type { CompetitionTarget, CompetitionPhase } from "../types/competition";
import type { TrainingObjective } from "../types/objectives";
import type { SessionBlueprint, SessionComponent } from "../types/sessionBlueprint";

function peakRaceComponents(
  competition: CompetitionTarget,
  mission: TrainingObjective,
  components: SessionComponent[]
): SessionComponent[] {
  const runningTypes = new Set([
    "marathon",
    "half_marathon",
    "10k",
    "5k",
    "sprint_100m",
    "hyrox",
  ]);

  if (!runningTypes.has(competition.type)) return components;

  if (mission.id === "power") {
    const hasSprint = components.some((c) => c.movementPattern === "sprint");
    if (!hasSprint) {
      return [
        ...components,
        {
          kind: "sprint",
          movementPattern: "sprint",
          category: "skill",
          searchIntent: "improve_skill",
          optional: competition.type === "marathon",
        },
      ];
    }
  }

  if (mission.id === "zone-2") {
    return components.map((c) =>
      c.kind === "conditioning" ? { ...c, optional: false, filler: false } : c
    );
  }

  return components;
}

function taperComponents(components: SessionComponent[]): SessionComponent[] {
  // Retain the primary mission and preparation. Reduce its working dose in
  // the prescription engine instead of deleting it and triggering fallback.
  return components.filter(c => !c.filler && !c.optional && c.kind !== "accessory");
}

function buildPhaseComponents(
  components: SessionComponent[],
  phase: CompetitionPhase,
  competition: CompetitionTarget,
  mission: TrainingObjective
): SessionComponent[] {
  switch (phase) {
    case "taper":
      return taperComponents(components);
    case "peak":
      return peakRaceComponents(competition, mission, components);
    case "build":
      return components.map((c) =>
        c.kind === "conditioning" || c.kind === "power"
          ? { ...c, optional: false }
          : c
      );
    case "base":
    default:
      return components;
  }
}

export function applyCompetitionPhaseBlueprint(
  blueprint: SessionBlueprint,
  mission: TrainingObjective,
  competition?: CompetitionTarget
): { blueprint: SessionBlueprint; phaseNote?: string } {
  if (!competition) return { blueprint };

  const components = buildPhaseComponents(
    blueprint.components,
    competition.phase,
    competition,
    mission
  );

  const phaseLabels: Record<CompetitionPhase, string> = {
    base: "Base phase — volume and movement quality.",
    build: "Build phase — progressive race-specific stress.",
    peak: "Peak phase — race-pace and skill rehearsal.",
    taper: "Taper phase — reduced volume, sharpened intent.",
  };

  return {
    blueprint: {
      ...blueprint,
      name: `${blueprint.name} · ${competition.phase}`,
      components,
    },
    phaseNote: `${competition.label} ${phaseLabels[competition.phase]} (${competition.weeksOut} week(s) out).`,
  };
}
