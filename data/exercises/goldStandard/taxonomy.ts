import type { MasterExercise, SportTag } from "../../../types/masterExercise";

type TaxonomyPatch = Partial<
  Pick<MasterExercise, "sports" | "primaryQuality" | "secondaryQualities" | "movementPattern">
>;

const COMBAT_COURT: SportTag[] = ["general", "court", "combat", "field", "team"];

/** Taxonomy fixes — no new exercises */
export const TAXONOMY_PATCHES: Record<string, TaxonomyPatch> = {
  "505-cod": {
    movementPattern: "decelerate",
    sports: COMBAT_COURT,
    primaryQuality: "change_of_direction",
    secondaryQualities: ["deceleration", "speed", "coordination"],
  },
  "pro-agility-shuttle": {
    movementPattern: "decelerate",
    sports: COMBAT_COURT,
    primaryQuality: "change_of_direction",
    secondaryQualities: ["acceleration", "deceleration", "coordination"],
  },
  "deceleration-drill": {
    movementPattern: "decelerate",
    sports: COMBAT_COURT,
    primaryQuality: "deceleration",
    secondaryQualities: ["change_of_direction", "robustness"],
  },
  "lateral-shuffle-to-sprint": {
    movementPattern: "change_direction",
    sports: COMBAT_COURT,
    primaryQuality: "change_of_direction",
  },
  "drop-landing": {
    movementPattern: "decelerate",
    primaryQuality: "deceleration",
    secondaryQualities: ["elasticity", "robustness"],
  },
  "stick-landing": {
    movementPattern: "decelerate",
    primaryQuality: "deceleration",
    secondaryQualities: ["balance", "stability"],
  },
  "zone2-run": {
    primaryQuality: "work_capacity",
    secondaryQualities: ["endurance", "robustness"],
    sports: ["general", "running", "field", "court", "hyrox"],
  },
  "bike-zone2": {
    primaryQuality: "work_capacity",
    secondaryQualities: ["endurance"],
    sports: ["general", "running", "hyrox", "court"],
  },
  "rower-zone2": {
    primaryQuality: "work_capacity",
    secondaryQualities: ["endurance"],
    sports: ["general", "hyrox", "field"],
  },
  "assault-bike-zone2": {
    primaryQuality: "work_capacity",
    secondaryQualities: ["endurance"],
    sports: ["general", "hyrox", "combat"],
  },
  "tempo-run": {
    primaryQuality: "work_capacity",
    secondaryQualities: ["endurance", "speed"],
    sports: ["general", "running", "field", "court"],
  },
  "sprint-interval-30-30": {
    primaryQuality: "work_capacity",
    secondaryQualities: ["speed", "endurance"],
    sports: ["general", "running", "field", "court", "combat"],
  },
  "single-leg-balance": {
    primaryQuality: "balance",
    secondaryQualities: ["stability", "robustness"],
  },
  "copenhagen-plank": {
    primaryQuality: "robustness",
    secondaryQualities: ["stability", "balance"],
    sports: ["general", "field", "court", "combat"],
  },
  "push-up": {
    sports: ["general", "field", "court", "combat", "team"],
  },
  "pull-up": {
    sports: ["general", "field", "court", "combat", "team"],
  },
  "hang-clean": {
    sports: ["general", "field", "court", "combat", "olympic"],
  },
  "power-clean": {
    sports: ["general", "field", "court", "combat", "olympic"],
  },
  "box-jump": {
    sports: ["general", "field", "court", "combat"],
  },
  "acceleration-sprint": {
    sports: ["general", "running", "field", "court", "combat"],
  },
  "10m-sprint": {
    sports: ["general", "running", "field", "court", "combat"],
  },
  "20m-sprint": {
    sports: ["general", "running", "field", "court", "combat"],
  },
};
