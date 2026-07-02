import type { Athlete } from "../types/athlete";
import type { TrainingSession } from "../types/session";
import type { AthleteState } from "../types/state";
import type { TrainingObjective } from "../types/objectives";
import type { SessionComponent } from "../types/sessionBlueprint";
import type { Contraindication, JointStress } from "../types/exercise";
import { getBlueprintForMission } from "../data/sessionBlueprints";
import { findExercises, type ExerciseSearchCriteria } from "./exerciseSearch";

type BuildSessionInput = {
  athlete: Athlete;
  state: AthleteState;
  mission: TrainingObjective;
};

export type BuiltSession = {
  session: TrainingSession;
  reasons: string[];
};

function painToContraindication(
  pain: AthleteState["pain"]
): Contraindication[] {
  const areas: Contraindication[] = [];

  if (pain.shoulder >= 5) areas.push("shoulder");
  if (pain.hip >= 5) areas.push("hip");
  if (pain.lowerBack >= 5) areas.push("lower_back");
  if (pain.knee >= 5) areas.push("knee");
  if (pain.ankle >= 5) areas.push("ankle");

  return areas;
}

function deriveMaxJointStress(
  state: AthleteState
): ExerciseSearchCriteria["maxJointStress"] {
  const maxJointStress: ExerciseSearchCriteria["maxJointStress"] = {};

  const jointMap: Array<{
    key: keyof NonNullable<ExerciseSearchCriteria["maxJointStress"]>;
    painKey: keyof AthleteState["pain"];
  }> = [
    { key: "shoulder", painKey: "shoulder" },
    { key: "hip", painKey: "hip" },
    { key: "lowerBack", painKey: "lowerBack" },
    { key: "knee", painKey: "knee" },
    { key: "ankle", painKey: "ankle" },
  ];

  for (const { key, painKey } of jointMap) {
    const painLevel = state.pain[painKey];

    if (painLevel >= 7) {
      maxJointStress[key] = "low";
    } else if (painLevel >= 4) {
      maxJointStress[key] = "moderate";
    }
  }

  if (state.readiness < 60) {
    maxJointStress.lowerBack ??= "moderate";
    maxJointStress.hip ??= "moderate";
  }

  return maxJointStress;
}

function deriveMaxDifficulty(state: AthleteState): number | undefined {
  if (state.readiness < 50) return 2;
  if (state.readiness < 70) return 3;
  return undefined;
}

function componentToSearchCriteria(
  component: SessionComponent,
  missionIntent: ExerciseSearchCriteria["intent"],
  state: AthleteState,
  athlete: Athlete
): ExerciseSearchCriteria {
  const injuryContraindications = athlete.injuries
    .filter((injury) => injury.severity >= 6)
    .map((injury) => injury.area as Contraindication);

  return {
    intent: missionIntent,
    movementPattern: component.movementPattern,
    category: component.category,
    availableEquipment: state.equipment,
    maxJointStress: deriveMaxJointStress(state),
    maxDifficulty: deriveMaxDifficulty(state),
    excludeContraindications: [
      ...painToContraindication(state.pain),
      ...injuryContraindications,
    ],
  };
}

export function buildSession({
  athlete,
  state,
  mission,
}: BuildSessionInput): BuiltSession {
  const blueprint = getBlueprintForMission(mission.id);
  const reasons: string[] = [
    `Mission selected: ${mission.name}.`,
    `Blueprint applied: ${blueprint.name}.`,
  ];

  const exercises = blueprint.components
    .map((component) => {
      const criteria = componentToSearchCriteria(
        component,
        blueprint.mission,
        state,
        athlete
      );

      const match = findExercises(criteria)[0];

      if (!match && !component.optional) {
        reasons.push(
          `No match found for ${component.kind}; component skipped.`
        );
      }

      return match;
    })
    .filter(Boolean);

  reasons.push(
    `Session built for ${state.availableMinutes} available minutes.`,
    `${exercises.length} exercises selected from blueprint components.`,
    `Joint stress and contraindications filtered from today's state.`
  );

  return {
    session: {
      id: `generated-${mission.id}`,
      week: 1,
      day: 1,
      title: `${athlete.name}'s ${mission.name}`,
      mission: "Build force, move well, and develop tendon capacity.",
      duration: Math.min(state.availableMinutes, 75),
      focus: [mission.name, "adaptive", "coach-built"],
      exercises,
    },
    reasons,
  };
}
