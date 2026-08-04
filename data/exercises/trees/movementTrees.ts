import type { MovementPattern } from "../../../types/movement";
import type { DatabaseCategory } from "../../../types/masterExercise";

export type MovementTreeNode = {
  id: string;
  name: string;
  level: number;
  databaseCategory: DatabaseCategory;
  subcategory: string;
  pattern: MovementPattern;
  progressions: string[];
  regressions: string[];
  alternatives: string[];
  prerequisites: string[];
};

type ChainInput = Omit<
  MovementTreeNode,
  "progressions" | "regressions" | "alternatives"
> & {
  alternatives?: string[];
};

function chain(nodes: ChainInput[]): MovementTreeNode[] {
  return nodes.map((node, i) => {
    const next = i < nodes.length - 1 ? nodes[i + 1].id : undefined;
    const prev = i > 0 ? nodes[i - 1].id : undefined;
    const progressions = next ? [next] : prev ? [prev] : ["movement-prep"];
    const regressions = prev ? [prev] : next ? [next] : ["movement-prep"];
    const alternatives =
      node.alternatives && node.alternatives.length > 0
        ? node.alternatives
        : regressions.length > 0
          ? [...regressions]
          : [...progressions];
    return {
      ...node,
      alternatives,
      progressions,
      regressions,
    };
  });
}

/** Squat progression ladder — 16 levels */
export const SQUAT_TREE: MovementTreeNode[] = chain([
  { id: "sit-to-stand", name: "Sit to Stand", level: 1, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["deep-squat-hold"], prerequisites: ["Pain-free knee flexion"] },
  { id: "box-squat", name: "Box Squat", level: 2, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["goblet-squat"], prerequisites: ["Sit to stand standard"] },
  { id: "goblet-squat", name: "Goblet Squat", level: 3, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["front-squat"], prerequisites: ["Box squat control"] },
  { id: "split-squat", name: "Split Squat", level: 4, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["atg-split-squat"], prerequisites: ["Bilateral squat pattern"] },
  { id: "atg-split-squat", name: "ATG Split Squat", level: 5, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["loaded-atg-split-squat"], prerequisites: ["Knee flexion tolerance"] },
  { id: "front-squat", name: "Front Squat", level: 6, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["high-bar-squat"], prerequisites: ["Thoracic extension", "Wrist rack mobility"] },
  { id: "high-bar-squat", name: "High-Bar Squat", level: 7, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["low-bar-squat"], prerequisites: ["Front squat or goblet standard"] },
  { id: "paused-squat", name: "Paused Squat", level: 8, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["anderson-squat"], prerequisites: ["High-bar control"] },
  { id: "rear-foot-elevated-split-squat", name: "Rear-Foot Elevated Split Squat", level: 9, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["front-foot-elevated-split-squat"], prerequisites: ["Split squat standard"] },
  { id: "loaded-atg-split-squat", name: "Loaded ATG Split Squat", level: 10, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["prone-split-squat"], prerequisites: ["Bodyweight ATG standard"] },
  { id: "low-bar-squat", name: "Low-Bar Squat", level: 11, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["high-bar-squat"], prerequisites: ["Hip hinge competency"] },
  { id: "zercher-squat", name: "Zercher Squat", level: 12, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["front-squat"], prerequisites: ["Front rack tolerance"] },
  { id: "front-foot-elevated-split-squat", name: "Front-Foot Elevated Split Squat", level: 13, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["rear-foot-elevated-split-squat"], prerequisites: ["RFESS standard"] },
  { id: "overhead-squat", name: "Overhead Squat", level: 14, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["snatch-grip-squat"], prerequisites: ["Shoulder flexion", "Snatch-width grip"] },
  { id: "anderson-squat", name: "Anderson Squat", level: 15, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["paused-squat"], prerequisites: ["Paused squat from bottom"] },
  { id: "cyclist-squat", name: "Cyclist Squat", level: 16, databaseCategory: "lower_body", subcategory: "Squat", pattern: "squat", alternatives: ["atg-split-squat"], prerequisites: ["ATG knee tolerance"] },
]);

/** Hinge ladder — 16 levels */
export const HINGE_TREE: MovementTreeNode[] = chain([
  { id: "hip-hinge-dowel", name: "Hip Hinge Dowel", level: 1, databaseCategory: "movement_prep", subcategory: "Activation", pattern: "hinge", alternatives: ["cat-cow"], prerequisites: ["Neutral spine awareness"] },
  { id: "glute-bridge", name: "Glute Bridge", level: 2, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["barbell-hip-thrust"], prerequisites: ["Hip hinge pattern"] },
  { id: "kettlebell-deadlift", name: "Kettlebell Deadlift", level: 3, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["trap-bar-deadlift"], prerequisites: ["Glute bridge standard"] },
  { id: "romanian-deadlift", name: "Romanian Deadlift", level: 4, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["single-leg-rdl"], prerequisites: ["KB deadlift control"] },
  { id: "trap-bar-deadlift", name: "Trap Bar Deadlift", level: 5, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["conventional-deadlift"], prerequisites: ["RDL pattern"] },
  { id: "conventional-deadlift", name: "Conventional Deadlift", level: 6, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["sumo-deadlift"], prerequisites: ["Trap bar or RDL standard"] },
  { id: "sumo-deadlift", name: "Sumo Deadlift", level: 7, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["conventional-deadlift"], prerequisites: ["Hip external rotation"] },
  { id: "single-leg-rdl", name: "Single-Leg RDL", level: 8, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["b-stance-rdl"], prerequisites: ["Bilateral RDL"] },
  { id: "barbell-hip-thrust", name: "Barbell Hip Thrust", level: 9, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["single-leg-hip-thrust"], prerequisites: ["Glute bridge standard"] },
  { id: "good-morning", name: "Good Morning", level: 10, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["romanian-deadlift"], prerequisites: ["RDL strength base"] },
  { id: "snatch-grip-deadlift", name: "Snatch-Grip Deadlift", level: 11, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["conventional-deadlift"], prerequisites: ["Conventional deadlift"] },
  { id: "deficit-deadlift", name: "Deficit Deadlift", level: 12, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["conventional-deadlift"], prerequisites: ["Conventional deadlift"] },
  { id: "b-stance-rdl", name: "B-Stance RDL", level: 13, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["single-leg-rdl"], prerequisites: ["Single-leg balance"] },
  { id: "single-leg-hip-thrust", name: "Single-Leg Hip Thrust", level: 14, databaseCategory: "lower_body", subcategory: "Hinge", pattern: "hinge", alternatives: ["barbell-hip-thrust"], prerequisites: ["Bilateral hip thrust"] },
  { id: "nordic-curl", name: "Nordic Curl", level: 15, databaseCategory: "lower_body", subcategory: "Hamstring", pattern: "hinge", alternatives: ["slider-hamstring-curl"], prerequisites: ["Eccentric hamstring strength"] },
  { id: "slider-hamstring-curl", name: "Slider Hamstring Curl", level: 16, databaseCategory: "lower_body", subcategory: "Hamstring", pattern: "hinge", alternatives: ["nordic-curl"], prerequisites: ["Glute-ham awareness"] },
]);

/** Push ladder — 16 levels */
export const PUSH_TREE: MovementTreeNode[] = chain([
  { id: "wall-push-up", name: "Wall Push-Up", level: 1, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["scap-push-up"], prerequisites: ["Scapular control"] },
  { id: "incline-push-up", name: "Incline Push-Up", level: 2, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["push-up"], prerequisites: ["Wall push-up standard"] },
  { id: "push-up", name: "Push-Up", level: 3, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["floor-press"], prerequisites: ["Incline push-up standard"] },
  { id: "tempo-push-up", name: "Tempo Push-Up", level: 4, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["push-up"], prerequisites: ["Push-up standard"] },
  { id: "feet-elevated-push-up", name: "Feet Elevated Push-Up", level: 5, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["ring-push-up"], prerequisites: ["Strict push-up"] },
  { id: "floor-press", name: "Floor Press", level: 6, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["bench-press"], prerequisites: ["Push-up standard"] },
  { id: "bench-press", name: "Bench Press", level: 7, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["close-grip-bench"], prerequisites: ["Floor press or push-up"] },
  { id: "landmine-press", name: "Landmine Press", level: 8, databaseCategory: "upper_body", subcategory: "Vertical Push", pattern: "push", alternatives: ["half-kneeling-landmine-press"], prerequisites: ["Shoulder stability"] },
  { id: "half-kneeling-landmine-press", name: "Half-Kneeling Landmine Press", level: 9, databaseCategory: "upper_body", subcategory: "Vertical Push", pattern: "push", alternatives: ["landmine-press"], prerequisites: ["Half-kneel stability"] },
  { id: "overhead-press", name: "Overhead Press", level: 10, databaseCategory: "upper_body", subcategory: "Vertical Push", pattern: "push", alternatives: ["push-press"], prerequisites: ["Landmine press standard"] },
  { id: "push-press", name: "Push Press", level: 11, databaseCategory: "upper_body", subcategory: "Vertical Push", pattern: "push", alternatives: ["jerk"], prerequisites: ["Overhead press"] },
  { id: "ring-push-up", name: "Ring Push-Up", level: 12, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["ring-dips"], prerequisites: ["Feet elevated push-up"] },
  { id: "weighted-push-up", name: "Weighted Push-Up", level: 13, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["bench-press"], prerequisites: ["Strict push-up 15+ reps"] },
  { id: "plyometric-push-up", name: "Plyometric Push-Up", level: 14, databaseCategory: "power", subcategory: "Plyometrics", pattern: "push", alternatives: ["med-ball-chest-pass"], prerequisites: ["Explosive push-up capacity"] },
  { id: "single-arm-push-up", name: "Single-Arm Push-Up", level: 15, databaseCategory: "upper_body", subcategory: "Horizontal Push", pattern: "push", alternatives: ["archer-push-up"], prerequisites: ["Weighted push-up standard"] },
  { id: "handstand-push-up", name: "Handstand Push-Up", level: 16, databaseCategory: "upper_body", subcategory: "Vertical Push", pattern: "push", alternatives: ["pike-push-up"], prerequisites: ["Overhead stability", "Wall handstand"] },
]);

/** Pull ladder — 15 levels */
export const PULL_TREE: MovementTreeNode[] = chain([
  { id: "scap-pull-up", name: "Scapular Pull-Up", level: 1, databaseCategory: "upper_body", subcategory: "Vertical Pull", pattern: "pull", alternatives: ["band-assisted-pull-up"], prerequisites: ["Shoulder depression"] },
  { id: "inverted-row", name: "Inverted Row", level: 2, databaseCategory: "upper_body", subcategory: "Horizontal Pull", pattern: "pull", alternatives: ["chest-supported-row"], prerequisites: ["Scapular control"] },
  { id: "band-assisted-pull-up", name: "Band-Assisted Pull-Up", level: 3, databaseCategory: "upper_body", subcategory: "Vertical Pull", pattern: "pull", alternatives: ["pull-up"], prerequisites: ["Inverted row standard"] },
  { id: "pull-up", name: "Pull-Up", level: 4, databaseCategory: "upper_body", subcategory: "Vertical Pull", pattern: "pull", alternatives: ["chin-up"], prerequisites: ["Band-assisted or inverted row"] },
  { id: "chin-up", name: "Chin-Up", level: 5, databaseCategory: "upper_body", subcategory: "Vertical Pull", pattern: "pull", alternatives: ["pull-up"], prerequisites: ["Pull-up standard"] },
  { id: "chest-supported-row", name: "Chest-Supported Row", level: 6, databaseCategory: "upper_body", subcategory: "Horizontal Pull", pattern: "pull", alternatives: ["barbell-row"], prerequisites: ["Inverted row"] },
  { id: "barbell-row", name: "Barbell Row", level: 7, databaseCategory: "upper_body", subcategory: "Horizontal Pull", pattern: "pull", alternatives: ["pendlay-row"], prerequisites: ["Chest-supported row"] },
  { id: "pendlay-row", name: "Pendlay Row", level: 8, databaseCategory: "upper_body", subcategory: "Horizontal Pull", pattern: "pull", alternatives: ["barbell-row"], prerequisites: ["Barbell row"] },
  { id: "weighted-pull-up", name: "Weighted Pull-Up", level: 9, databaseCategory: "upper_body", subcategory: "Vertical Pull", pattern: "pull", alternatives: ["chest-to-bar-pull-up"], prerequisites: ["8+ strict pull-ups"] },
  { id: "chest-to-bar-pull-up", name: "Chest-to-Bar Pull-Up", level: 10, databaseCategory: "upper_body", subcategory: "Vertical Pull", pattern: "pull", alternatives: ["weighted-pull-up"], prerequisites: ["Pull-up standard"] },
  { id: "muscle-up", name: "Muscle-Up", level: 11, databaseCategory: "upper_body", subcategory: "Vertical Pull", pattern: "pull", alternatives: ["ring-muscle-up"], prerequisites: ["Pull-up + dip strength"] },
  { id: "single-arm-row", name: "Single-Arm Row", level: 12, databaseCategory: "upper_body", subcategory: "Horizontal Pull", pattern: "pull", alternatives: ["meadows-row"], prerequisites: ["Bilateral row strength"] },
  { id: "meadows-row", name: "Meadows Row", level: 13, databaseCategory: "upper_body", subcategory: "Horizontal Pull", pattern: "pull", alternatives: ["barbell-row"], prerequisites: ["Barbell row"] },
  { id: "archer-pull-up", name: "Archer Pull-Up", level: 14, databaseCategory: "upper_body", subcategory: "Vertical Pull", pattern: "pull", alternatives: ["weighted-pull-up"], prerequisites: ["Weighted pull-up"] },
  { id: "rope-climb", name: "Rope Climb", level: 15, databaseCategory: "upper_body", subcategory: "Vertical Pull", pattern: "pull", alternatives: ["pull-up"], prerequisites: ["Pull-up endurance", "Grip strength"] },
]);

/** Sprint ladder — 12 levels */
export const SPRINT_TREE: MovementTreeNode[] = chain([
  { id: "march-skip", name: "March Skip", level: 1, databaseCategory: "speed", subcategory: "Sprint Drills", pattern: "locomotion", alternatives: ["wall-drill"], prerequisites: ["Pain-free locomotion"] },
  { id: "wall-drill", name: "Wall Drill", level: 2, databaseCategory: "speed", subcategory: "Sprint Drills", pattern: "locomotion", alternatives: ["a-skip"], prerequisites: ["March skip rhythm"] },
  { id: "a-skip", name: "A-Skip", level: 3, databaseCategory: "speed", subcategory: "Sprint Drills", pattern: "locomotion", alternatives: ["b-skip"], prerequisites: ["Wall drill mechanics"] },
  { id: "b-skip", name: "B-Skip", level: 4, databaseCategory: "speed", subcategory: "Sprint Drills", pattern: "locomotion", alternatives: ["wicket-run"], prerequisites: ["A-skip standard"] },
  { id: "falling-start", name: "Falling Start", level: 5, databaseCategory: "speed", subcategory: "Acceleration", pattern: "locomotion", alternatives: ["3-point-start"], prerequisites: ["B-skip mechanics"] },
  { id: "3-point-start", name: "3-Point Start", level: 6, databaseCategory: "speed", subcategory: "Acceleration", pattern: "locomotion", alternatives: ["block-start"], prerequisites: ["Falling start"] },
  { id: "acceleration-sprint", name: "Acceleration Sprint", level: 7, databaseCategory: "speed", subcategory: "Acceleration", pattern: "locomotion", alternatives: ["10m-sprint"], prerequisites: ["3-point start"] },
  { id: "10m-sprint", name: "10m Sprint", level: 8, databaseCategory: "speed", subcategory: "Acceleration", pattern: "locomotion", alternatives: ["20m-sprint"], prerequisites: ["Acceleration sprint"] },
  { id: "20m-sprint", name: "20m Sprint", level: 9, databaseCategory: "speed", subcategory: "Top Speed", pattern: "locomotion", alternatives: ["30m-sprint"], prerequisites: ["10m sprint"] },
  { id: "30m-sprint", name: "30m Sprint", level: 10, databaseCategory: "speed", subcategory: "Top Speed", pattern: "locomotion", alternatives: ["max-velocity-sprint"], prerequisites: ["20m sprint"] },
  { id: "max-velocity-sprint", name: "Max Velocity Sprint", level: 11, databaseCategory: "speed", subcategory: "Top Speed", pattern: "locomotion", alternatives: ["flying-sprint"], prerequisites: ["30m sprint"] },
  { id: "flying-sprint", name: "Flying Sprint", level: 12, databaseCategory: "speed", subcategory: "Top Speed", pattern: "locomotion", alternatives: ["wicket-run"], prerequisites: ["Max velocity exposure"] },
]);

/** Jump ladder — 12 levels */
export const JUMP_TREE: MovementTreeNode[] = chain([
  { id: "pogo-hop", name: "Pogo Hop", level: 1, databaseCategory: "power", subcategory: "Plyometrics", pattern: "jump", alternatives: ["squat-jump"], prerequisites: ["Ankle stiffness"] },
  { id: "squat-jump", name: "Squat Jump", level: 2, databaseCategory: "power", subcategory: "Plyometrics", pattern: "jump", alternatives: ["box-jump"], prerequisites: ["Pogo hop rhythm"] },
  { id: "countermovement-jump", name: "Countermovement Jump", level: 3, databaseCategory: "power", subcategory: "Plyometrics", pattern: "jump", alternatives: ["squat-jump"], prerequisites: ["Squat jump"] },
  { id: "box-jump", name: "Box Jump", level: 4, databaseCategory: "power", subcategory: "Plyometrics", pattern: "jump", alternatives: ["depth-jump"], prerequisites: ["CMJ landing quality"] },
  { id: "broad-jump", name: "Broad Jump", level: 5, databaseCategory: "power", subcategory: "Plyometrics", pattern: "jump", alternatives: ["single-leg-hop"], prerequisites: ["Box jump standard"] },
  { id: "depth-jump", name: "Depth Jump", level: 6, databaseCategory: "power", subcategory: "Reactive", pattern: "jump", alternatives: ["reactive-box-jump"], prerequisites: ["Box jump", "Landing mechanics"] },
  { id: "hurdle-hop", name: "Hurdle Hop", level: 7, databaseCategory: "power", subcategory: "Reactive", pattern: "jump", alternatives: ["continuous-hurdle-hop"], prerequisites: ["Depth jump contacts"] },
  { id: "lateral-bound", name: "Lateral Bound", level: 8, databaseCategory: "power", subcategory: "Bounding", pattern: "jump", alternatives: ["skater-hop"], prerequisites: ["Single-leg landing"] },
  { id: "bounds", name: "Bounds", level: 9, databaseCategory: "power", subcategory: "Bounding", pattern: "jump", alternatives: ["alternating-bound"], prerequisites: ["Broad jump"] },
  { id: "tuck-jump", name: "Tuck Jump", level: 10, databaseCategory: "power", subcategory: "Plyometrics", pattern: "jump", alternatives: ["hurdle-hop"], prerequisites: ["CMJ power"] },
  { id: "approach-jump", name: "Approach Jump", level: 11, databaseCategory: "power", subcategory: "Plyometrics", pattern: "jump", alternatives: ["hurdle-jump"], prerequisites: ["Broad jump", "Approach steps"] },
  { id: "continuous-hurdle-hop", name: "Continuous Hurdle Hop", level: 12, databaseCategory: "power", subcategory: "Reactive", pattern: "jump", alternatives: ["hurdle-hop"], prerequisites: ["Hurdle hop stick standard"] },
]);

/** Olympic ladder — 12 levels */
export const OLYMPIC_TREE: MovementTreeNode[] = chain([
  { id: "hang-power-position", name: "Hang Power Position", level: 1, databaseCategory: "power", subcategory: "Olympic Lift", pattern: "hinge", alternatives: ["clean-pull"], prerequisites: ["Front squat", "RDL"] },
  { id: "kb-goblet-clean", name: "KB Goblet Clean", level: 2, databaseCategory: "power", subcategory: "Olympic Lift", pattern: "hinge", alternatives: ["hang-clean"], prerequisites: ["Hip hinge power"] },
  { id: "hang-clean", name: "Hang Clean", level: 3, databaseCategory: "power", subcategory: "Clean", pattern: "hinge", alternatives: ["power-clean"], prerequisites: ["Goblet clean"] },
  { id: "power-clean", name: "Power Clean", level: 4, databaseCategory: "power", subcategory: "Clean", pattern: "hinge", alternatives: ["squat-clean"], prerequisites: ["Hang clean"] },
  { id: "clean-pull", name: "Clean Pull", level: 5, databaseCategory: "power", subcategory: "Clean", pattern: "hinge", alternatives: ["power-clean"], prerequisites: ["RDL strength"] },
  { id: "hang-snatch", name: "Hang Snatch", level: 6, databaseCategory: "power", subcategory: "Snatch", pattern: "hinge", alternatives: ["power-snatch"], prerequisites: ["Overhead squat mobility"] },
  { id: "power-snatch", name: "Power Snatch", level: 7, databaseCategory: "power", subcategory: "Snatch", pattern: "hinge", alternatives: ["squat-snatch"], prerequisites: ["Hang snatch"] },
  { id: "push-jerk", name: "Push Jerk", level: 8, databaseCategory: "power", subcategory: "Jerk", pattern: "push", alternatives: ["split-jerk"], prerequisites: ["Push press"] },
  { id: "split-jerk", name: "Split Jerk", level: 9, databaseCategory: "power", subcategory: "Jerk", pattern: "push", alternatives: ["push-jerk"], prerequisites: ["Push jerk"] },
  { id: "squat-clean", name: "Squat Clean", level: 10, databaseCategory: "power", subcategory: "Clean", pattern: "hinge", alternatives: ["power-clean"], prerequisites: ["Power clean", "Front squat"] },
  { id: "squat-snatch", name: "Squat Snatch", level: 11, databaseCategory: "power", subcategory: "Snatch", pattern: "hinge", alternatives: ["power-snatch"], prerequisites: ["Power snatch", "Overhead squat"] },
  { id: "snatch-pull", name: "Snatch Pull", level: 12, databaseCategory: "power", subcategory: "Snatch", pattern: "hinge", alternatives: ["power-snatch"], prerequisites: ["Snatch-grip deadlift"] },
]);

/** Carry ladder — 10 levels */
export const CARRY_TREE: MovementTreeNode[] = chain([
  { id: "rack-march", name: "Rack March", level: 1, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["farmer-carry"], prerequisites: ["Postural control"] },
  { id: "suitcase-carry", name: "Suitcase Carry", level: 2, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["farmer-carry"], prerequisites: ["Anti-lateral flexion"] },
  { id: "farmer-carry", name: "Farmer Carry", level: 3, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["trap-bar-carry"], prerequisites: ["Grip strength"] },
  { id: "front-rack-carry", name: "Front Rack Carry", level: 4, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["zercher-carry"], prerequisites: ["Farmer carry"] },
  { id: "waiter-carry", name: "Waiter Carry", level: 5, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["overhead-carry"], prerequisites: ["Shoulder stability"] },
  { id: "overhead-carry", name: "Overhead Carry", level: 6, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["yoke-carry"], prerequisites: ["Waiter carry"] },
  { id: "zercher-carry", name: "Zercher Carry", level: 7, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["front-rack-carry"], prerequisites: ["Front rack carry"] },
  { id: "cross-body-carry", name: "Cross-Body Carry", level: 8, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["suitcase-carry"], prerequisites: ["Anti-rotation capacity"] },
  { id: "yoke-carry", name: "Yoke Carry", level: 9, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["farmer-carry"], prerequisites: ["Heavy carry experience"] },
  { id: "overhead-yoke-walk", name: "Overhead Yoke Walk", level: 10, databaseCategory: "core", subcategory: "Carry", pattern: "carry", alternatives: ["overhead-carry"], prerequisites: ["Overhead carry standard"] },
]);

/** Core ladder — 15 levels */
export const CORE_TREE: MovementTreeNode[] = chain([
  { id: "dead-bug", name: "Dead Bug", level: 1, databaseCategory: "core", subcategory: "Anti Extension", pattern: "brace", alternatives: ["hollow-hold"], prerequisites: ["Pelvic control"] },
  { id: "hollow-hold", name: "Hollow Hold", level: 2, databaseCategory: "core", subcategory: "Anti Extension", pattern: "brace", alternatives: ["plank"], prerequisites: ["Dead bug"] },
  { id: "plank", name: "Plank", level: 3, databaseCategory: "core", subcategory: "Brace", pattern: "brace", alternatives: ["rkc-plank"], prerequisites: ["Hollow hold"] },
  { id: "side-plank", name: "Side Plank", level: 4, databaseCategory: "core", subcategory: "Anti Lateral Flexion", pattern: "anti_lateral_flexion", alternatives: ["copenhagen-plank"], prerequisites: ["Front plank"] },
  { id: "pallof-press", name: "Pallof Press", level: 5, databaseCategory: "core", subcategory: "Anti Rotation", pattern: "anti_rotate", alternatives: ["anti-rotation-hold"], prerequisites: ["Plank standard"] },
  { id: "bird-dog", name: "Bird Dog", level: 6, databaseCategory: "core", subcategory: "Anti Extension", pattern: "brace", alternatives: ["dead-bug"], prerequisites: ["Dead bug"] },
  { id: "bear-crawl", name: "Bear Crawl", level: 7, databaseCategory: "core", subcategory: "Crawl", pattern: "crawl", alternatives: ["crawling-plank"], prerequisites: ["Plank endurance"] },
  { id: "ab-wheel-rollout", name: "Ab Wheel Rollout", level: 8, databaseCategory: "core", subcategory: "Anti Extension", pattern: "anti_extension", alternatives: ["plank"], prerequisites: ["Hollow hold strength"] },
  { id: "cable-chop", name: "Cable Chop", level: 9, databaseCategory: "core", subcategory: "Rotation", pattern: "rotate", alternatives: ["landmine-rotation"], prerequisites: ["Pallof press"] },
  { id: "landmine-rotation", name: "Landmine Rotation", level: 10, databaseCategory: "core", subcategory: "Rotation", pattern: "rotate", alternatives: ["cable-chop"], prerequisites: ["Anti-rotation standard"] },
  { id: "hanging-knee-raise", name: "Hanging Knee Raise", level: 11, databaseCategory: "core", subcategory: "Anti Extension", pattern: "anti_extension", alternatives: ["dead-bug"], prerequisites: ["Grip endurance"] },
  { id: "copenhagen-plank", name: "Copenhagen Plank", level: 12, databaseCategory: "core", subcategory: "Anti Lateral Flexion", pattern: "anti_lateral_flexion", alternatives: ["side-plank"], prerequisites: ["Side plank"] },
  { id: "stir-the-pot", name: "Stir the Pot", level: 13, databaseCategory: "core", subcategory: "Anti Extension", pattern: "brace", alternatives: ["plank"], prerequisites: ["Plank on unstable surface"] },
  { id: "weighted-plank", name: "Weighted Plank", level: 14, databaseCategory: "core", subcategory: "Brace", pattern: "brace", alternatives: ["rkc-plank"], prerequisites: ["60s plank standard"] },
  { id: "dragon-flag", name: "Dragon Flag", level: 15, databaseCategory: "core", subcategory: "Anti Extension", pattern: "anti_extension", alternatives: ["ab-wheel-rollout"], prerequisites: ["Ab wheel rollout"] },
]);

/** Mobility progression ladder — 6 levels */
export const MOBILITY_TREE: MovementTreeNode[] = chain([
  { id: "cat-cow", name: "Cat Cow", level: 1, databaseCategory: "movement_prep", subcategory: "Spine", pattern: "mobility", alternatives: ["worlds-greatest-stretch"], prerequisites: ["Pain-free quadruped"] },
  { id: "ankle-cars", name: "Ankle CARs", level: 2, databaseCategory: "movement_prep", subcategory: "Ankle", pattern: "mobility", alternatives: ["ankle-mobility-wall"], prerequisites: ["Pain-free ankle ROM"] },
  { id: "hip-cars", name: "Hip CARs", level: 3, databaseCategory: "movement_prep", subcategory: "Hip", pattern: "mobility", alternatives: ["couch-stretch-prep"], prerequisites: ["Ankle CARs standard"] },
  { id: "worlds-greatest-stretch", name: "World's Greatest Stretch", level: 4, databaseCategory: "movement_prep", subcategory: "Hip", pattern: "mobility", alternatives: ["deep-squat-hold"], prerequisites: ["Hip CARs standard"] },
  { id: "ankle-mobility-wall", name: "Ankle Mobility Wall", level: 5, databaseCategory: "movement_prep", subcategory: "Ankle", pattern: "mobility", alternatives: ["calf-stretch"], prerequisites: ["Ankle dorsiflexion screen"] },
  { id: "couch-stretch-prep", name: "Couch Stretch", level: 6, databaseCategory: "movement_prep", subcategory: "Hip Flexor", pattern: "mobility", alternatives: ["hip-flexor-band-activation"], prerequisites: ["Hip flexor length screen"] },
]);

/** Conditioning progression ladder — 6 levels */
export const CONDITIONING_TREE: MovementTreeNode[] = chain([
  { id: "recovery-walk", name: "Recovery Walk", level: 1, databaseCategory: "conditioning", subcategory: "Zone 1", pattern: "locomotion", alternatives: ["zone2-run"], prerequisites: ["Pain-free walking"] },
  { id: "zone2-run", name: "Zone 2 Run", level: 2, databaseCategory: "conditioning", subcategory: "Zone 2", pattern: "locomotion", alternatives: ["bike-zone2"], prerequisites: ["20 min walk standard"] },
  { id: "bike-zone2", name: "Bike Zone 2", level: 3, databaseCategory: "conditioning", subcategory: "Zone 2", pattern: "locomotion", alternatives: ["rower-zone2"], prerequisites: ["Zone 2 run or walk standard"] },
  { id: "tempo-run", name: "Tempo Run", level: 4, databaseCategory: "conditioning", subcategory: "Tempo", pattern: "locomotion", alternatives: ["sprint-interval-30-30"], prerequisites: ["4 weeks zone 2 base"] },
  { id: "sprint-interval-30-30", name: "Sprint Interval 30/30", level: 5, databaseCategory: "conditioning", subcategory: "Intervals", pattern: "locomotion", alternatives: ["hill-sprint"], prerequisites: ["Tempo run standard"] },
  { id: "sled-push-conditioning", name: "Sled Push Conditioning", level: 6, databaseCategory: "conditioning", subcategory: "Mixed", pattern: "locomotion", alternatives: ["ruck-march"], prerequisites: ["Zone 2 base + sled access"] },
]);

/** Robustness / tendon capacity ladder — 6 levels */
export const ROBUSTNESS_TREE: MovementTreeNode[] = chain([
  { id: "tibialis-raise", name: "Tibialis Raise", level: 1, databaseCategory: "lower_body", subcategory: "Shin", pattern: "squat", alternatives: ["eccentric-calf-raise"], prerequisites: ["Pain-free ankle dorsiflexion"] },
  { id: "eccentric-calf-raise", name: "Eccentric Calf Raise", level: 2, databaseCategory: "lower_body", subcategory: "Calf", pattern: "squat", alternatives: ["soleus-raise"], prerequisites: ["Tibialis raise standard"] },
  { id: "soleus-raise", name: "Soleus Raise", level: 3, databaseCategory: "lower_body", subcategory: "Calf", pattern: "squat", alternatives: ["achilles-isometric"], prerequisites: ["Eccentric calf raise standard"] },
  { id: "assisted-nordic-curl", name: "Assisted Nordic Curl", level: 4, databaseCategory: "lower_body", subcategory: "Hamstring", pattern: "hinge", alternatives: ["nordic-curl"], prerequisites: ["Hamstring bridge standard"] },
  { id: "nordic-curl", name: "Nordic Curl", level: 5, databaseCategory: "lower_body", subcategory: "Hamstring", pattern: "hinge", alternatives: ["assisted-nordic-curl"], prerequisites: ["5 assisted nordics"] },
  { id: "copenhagen-plank", name: "Copenhagen Plank", level: 6, databaseCategory: "core", subcategory: "Adductor", pattern: "anti_lateral_flexion", alternatives: ["spanish-squat"], prerequisites: ["Side plank 30s/side"] },
]);

/** Recovery progression ladder — 6 levels */
export const RECOVERY_TREE: MovementTreeNode[] = chain([
  { id: "box-breathing-recovery", name: "Box Breathing", level: 1, databaseCategory: "recovery", subcategory: "Breath", pattern: "breathe", alternatives: ["legs-up-wall"], prerequisites: ["None"] },
  { id: "foam-roll-quads", name: "Foam Roll Quads", level: 2, databaseCategory: "recovery", subcategory: "Tissue", pattern: "mobility", alternatives: ["recovery-walk"], prerequisites: ["Pain-free prone"] },
  { id: "legs-up-wall", name: "Legs Up Wall", level: 3, databaseCategory: "recovery", subcategory: "Parasympathetic", pattern: "breathe", alternatives: ["box-breathing-recovery"], prerequisites: ["Box breathing standard"] },
  { id: "recovery-walk", name: "Recovery Walk", level: 4, databaseCategory: "recovery", subcategory: "Active Recovery", pattern: "locomotion", alternatives: ["deep-squat-hold"], prerequisites: ["Pain-free walking"] },
  { id: "deep-squat-hold", name: "Deep Squat Hold", level: 5, databaseCategory: "recovery", subcategory: "Mobility", pattern: "mobility", alternatives: ["cat-cow"], prerequisites: ["Pain-free squat bottom"] },
  { id: "cat-cow", name: "Cat Cow", level: 6, databaseCategory: "recovery", subcategory: "Spine", pattern: "mobility", alternatives: ["movement-prep"], prerequisites: ["Pain-free quadruped"] },
]);

export const ALL_MOVEMENT_TREES = [
  SQUAT_TREE,
  HINGE_TREE,
  PUSH_TREE,
  PULL_TREE,
  SPRINT_TREE,
  JUMP_TREE,
  OLYMPIC_TREE,
  CARRY_TREE,
  CORE_TREE,
  MOBILITY_TREE,
  CONDITIONING_TREE,
  ROBUSTNESS_TREE,
  RECOVERY_TREE,
];

export const TREE_EXERCISE_COUNT = ALL_MOVEMENT_TREES.reduce(
  (sum, tree) => sum + tree.length,
  0
);
