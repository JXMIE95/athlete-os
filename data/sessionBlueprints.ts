import type { SessionBlueprint } from "../types/sessionBlueprint";

export const SESSION_BLUEPRINTS: Record<string, SessionBlueprint> = {
  develop_lower_force: {
    id: "develop-lower-force",
    mission: "develop_lower_force",
    name: "Lower Force Development",
    components: [
      {
        kind: "warmup",
        movementPattern: "locomotion",
        category: "warmup",
      },
      {
        kind: "power",
        movementPattern: "jump",
        category: "power",
      },
      {
        kind: "strength",
        movementPattern: "squat",
        category: "strength",
      },
      {
        kind: "single_leg",
        movementPattern: "squat",
        category: "accessory",
      },
    ],
  },

  develop_upper_force: {
    id: "develop-upper-force",
    mission: "develop_upper_force",
    name: "Upper Force Development",
    components: [
      {
        kind: "warmup",
        movementPattern: "mobility",
        category: "warmup",
        optional: true,
      },
      {
        kind: "upper_push",
        movementPattern: "push",
        category: "strength",
      },
      {
        kind: "upper_pull",
        movementPattern: "pull",
        category: "strength",
      },
      {
        kind: "accessory",
        movementPattern: "pull",
        category: "accessory",
        optional: true,
      },
      {
        kind: "mobility",
        movementPattern: "mobility",
        category: "mobility",
      },
    ],
  },

  develop_power: {
    id: "develop-power",
    mission: "develop_power",
    name: "Power & Elasticity",
    components: [
      {
        kind: "warmup",
        movementPattern: "locomotion",
        category: "warmup",
      },
      {
        kind: "power",
        movementPattern: "jump",
        category: "power",
      },
      {
        kind: "power",
        movementPattern: "throw",
        category: "power",
      },
      {
        kind: "strength",
        movementPattern: "squat",
        category: "strength",
        optional: true,
      },
      {
        kind: "mobility",
        movementPattern: "mobility",
        category: "mobility",
      },
    ],
  },

  develop_capacity: {
    id: "develop-capacity",
    mission: "develop_capacity",
    name: "Aerobic Capacity",
    components: [
      {
        kind: "warmup",
        movementPattern: "locomotion",
        category: "warmup",
      },
      {
        kind: "conditioning",
        movementPattern: "locomotion",
        category: "conditioning",
      },
      {
        kind: "core",
        movementPattern: "core",
        category: "accessory",
        optional: true,
      },
      {
        kind: "mobility",
        movementPattern: "mobility",
        category: "mobility",
      },
    ],
  },

  improve_mobility: {
    id: "improve-mobility",
    mission: "improve_mobility",
    name: "Mobility & Tissue Quality",
    components: [
      {
        kind: "warmup",
        movementPattern: "locomotion",
        category: "warmup",
      },
      {
        kind: "mobility",
        movementPattern: "mobility",
        category: "mobility",
      },
      {
        kind: "mobility",
        movementPattern: "squat",
        category: "accessory",
      },
      {
        kind: "mobility",
        movementPattern: "mobility",
        category: "mobility",
        optional: true,
      },
    ],
  },
};

export function getBlueprintForMission(missionId: string): SessionBlueprint {
  const byObjectiveId: Record<string, string> = {
    "lower-force": "develop_lower_force",
    "upper-strength": "develop_upper_force",
    power: "develop_power",
    "zone-2": "develop_capacity",
    mobility: "improve_mobility",
  };

  const blueprintKey = byObjectiveId[missionId];

  if (blueprintKey && SESSION_BLUEPRINTS[blueprintKey]) {
    return SESSION_BLUEPRINTS[blueprintKey];
  }

  return SESSION_BLUEPRINTS.develop_lower_force;
}
