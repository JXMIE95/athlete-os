import type { MasterExercise } from "../types/masterExercise";
import type { DatabaseCategory } from "../types/masterExercise";
import type { MovementPattern } from "../types/movement";
import { YT, youtubeWatchUrl } from "../lib/youtubeVideos";

export type VideoSource = "exercise" | "related" | "keyword" | "subcategory" | "pattern" | "category" | "default";

/** Curated form tutorials — all IDs verified embeddable via YouTube oEmbed */
export const EXERCISE_VIDEO_IDS: Record<string, string> = {
  "goblet-squat": YT.gobletSquat,
  "bodyweight-squat": YT.bodyweightSquat,
  "barbell-back-squat": YT.backSquat,
  "front-squat": YT.frontSquat,
  "bulgarian-split-squat": YT.splitSquat,
  "romanian-deadlift": YT.rdl,
  "conventional-deadlift": YT.deadlift,
  "trap-bar-deadlift": YT.deadlift,
  "sumo-deadlift": YT.deadlift,
  "bench-press": YT.benchPress,
  "incline-dumbbell-press": YT.inclinePress,
  "overhead-press": YT.overheadPress,
  "pull-up": YT.pullUp,
  "chin-up": YT.latPulldown,
  "lat-pulldown": YT.latPulldown,
  "barbell-row": YT.row,
  "dumbbell-row": YT.row,
  "hip-thrust": YT.hipThrust,
  "glute-bridge": YT.hipThrust,
  "lunge": YT.lunge,
  "walking-lunge": YT.lunge,
  "step-up": YT.lunge,
  "box-breathing": YT.recovery,
  "box-breathing-recovery": YT.recovery,
  "diaphragmatic-breathing": YT.recovery,
  "cat-cow": YT.mobility,
  "childs-pose": YT.mobility,
  "foam-roll-quads": YT.mobility,
  "recovery-walk": YT.zone2,
  "plank": YT.plank,
  "side-plank": YT.sidePlank,
  "dead-bug": YT.birdDog,
  "pallof-press": YT.copenhagen,
  "box-jump": YT.jump,
  "broad-jump": YT.jump,
  "med-ball-slam": YT.medBall,
  "battle-rope": YT.medBall,
  "assault-bike": YT.zone2,
  "easy-spin-recovery": YT.zone2,
  "farmers-carry": YT.sledCarry,
  "turkish-get-up": YT.getUp,
  "calf-raise": YT.calfAnkle,
  "hamstring-curl": YT.nordic,
  "leg-extension": YT.legExtension,
  "face-pull": YT.facePull,
  "band-pull-apart": YT.facePull,
  "worlds-greatest-stretch": YT.mobility,
  "hip-flexor-stretch": YT.mobility,
  "jefferson-curl": YT.goodMorning,
  "good-morning": YT.goodMorning,
  "clean": YT.hangClean,
  "snatch": YT.hangClean,
  "power-clean": YT.hangClean,
  "kettlebell-swing": YT.kbSwing,
  "sled-push": YT.sledCarry,
  "sled-drag": YT.sledCarry,
  "hill-sprint": YT.speedDrill,
  "a-skip": YT.speedDrill,
  "high-knee-drill": YT.skipDrill,
  "pool-recovery-swim": YT.zone2,
  "pool-float-recovery": YT.zone2,

  // Gold-standard exercises
  "10m-sprint": YT.speedDrill,
  "20m-sprint": YT.speedDrill,
  "505-cod": YT.agility,
  "ab-wheel-rollout": YT.abWheel,
  "acceleration-sprint": YT.speedDrill,
  "achilles-isometric": YT.calfAnkle,
  "ankle-cars": YT.calfAnkle,
  "ankle-mobility-wall": YT.calfAnkle,
  "assault-bike-zone2": YT.zone2,
  "assisted-nordic-curl": YT.assistedNordic,
  "atg-split-squat": YT.atgSplitSquat,
  "b-skip": YT.skipDrill,
  "backward-sled-drag": YT.sledCarry,
  "band-assisted-pull-up": YT.latPulldown,
  "barbell-hip-thrust": YT.hipThrust,
  "bike-zone2": YT.zone2,
  "bird-dog": YT.birdDog,
  "box-squat": YT.backSquat,
  "build-up-sprint": YT.speedDrill,
  "calf-stretch": YT.calfAnkle,
  "copenhagen-plank": YT.copenhagen,
  "couch-stretch-prep": YT.mobility,
  "countermovement-jump": YT.jump,
  "deceleration-drill": YT.speedDrill,
  "deep-squat-hold": YT.atgSplitSquat,
  "drop-landing": YT.jump,
  "eccentric-calf-raise": YT.calfAnkle,
  "falling-start": YT.speedDrill,
  "farmer-carry": YT.sledCarry,
  "front-rack-carry": YT.getUp,
  "half-kneeling-chop": YT.copenhagen,
  "hang-clean": YT.hangClean,
  "high-bar-squat": YT.backSquat,
  "hip-cars": YT.hipCars,
  "hip-flexor-band-activation": YT.mobility,
  "hip-hinge-dowel": YT.hipHinge,
  "inverted-row": YT.row,
  "landmine-press": YT.landminePress,
  "lateral-shuffle-to-sprint": YT.agility,
  "legs-up-wall": YT.recovery,
  "march-skip": YT.skipDrill,
  "med-ball-chest-pass": YT.medBall,
  "medicine-ball-slam": YT.medBall,
  "movement-prep": YT.mobility,
  "nordic-curl": YT.nordic,
  "patellar-isometric": YT.spanishSquat,
  "pro-agility-shuttle": YT.agility,
  "push-press": YT.overheadPress,
  "push-up": YT.pushUp,
  "rear-foot-elevated-split-squat": YT.splitSquat,
  "resisted-sprint": YT.speedDrill,
  "rkc-plank": YT.plank,
  "rower-zone2": YT.rower,
  "ruck-march": YT.zone2,
  "scap-push-up": YT.facePull,
  "single-leg-balance": YT.atgSplitSquat,
  "single-leg-rdl": YT.rdl,
  "sit-to-stand": YT.gobletSquat,
  "sled-push-conditioning": YT.sledCarry,
  "soleus-raise": YT.calfAnkle,
  "spanish-squat": YT.spanishSquat,
  "split-squat": YT.splitSquat,
  "sprint-interval-30-30": YT.speedDrill,
  "step-down": YT.lunge,
  "stick-landing": YT.jump,
  "suitcase-carry": YT.landminePress,
  "tempo-run": YT.zone2,
  "terminal-knee-extension": YT.tke,
  "tibialis-raise": YT.calfAnkle,
  "wall-drill": YT.speedDrill,
  "zone2-run": YT.zone2,
};

const SUBCATEGORY_VIDEO_IDS: Record<string, string> = {
  "back squat": YT.backSquat,
  "front squat": YT.frontSquat,
  "deadlift": YT.deadlift,
  "rdl": YT.rdl,
  "bench press": YT.benchPress,
  "overhead press": YT.overheadPress,
  "pull-up": YT.pullUp,
  "row": YT.row,
  "lunge": YT.lunge,
  "hip thrust": YT.hipThrust,
  "hamstrings": YT.nordic,
  "quads": YT.legExtension,
  "glutes": YT.hipThrust,
  "calves": YT.calfAnkle,
  "shoulders": YT.overheadPress,
  "chest": YT.benchPress,
  "back": YT.row,
  "core": YT.plank,
  "mobility": YT.mobility,
  "recovery": YT.recovery,
  "breathing": YT.recovery,
  "sprint": YT.speedDrill,
  "plyometrics": YT.jump,
  "olympic": YT.hangClean,
  "swimming": YT.zone2,
  "conditioning": YT.zone2,
  "carries": YT.sledCarry,
  "vmo": YT.legExtension,
  "rotator cuff": YT.facePull,
  "med ball": YT.medBall,
  "sled": YT.sledCarry,
  "kettlebell": YT.kbSwing,
};

const PATTERN_VIDEO_IDS: Record<MovementPattern, string> = {
  squat: YT.bodyweightSquat,
  hinge: YT.deadlift,
  lunge: YT.lunge,
  step: YT.lunge,
  push: YT.benchPress,
  pull: YT.pullUp,
  carry: YT.sledCarry,
  rotate: YT.copenhagen,
  anti_rotate: YT.copenhagen,
  anti_extension: YT.birdDog,
  anti_lateral_flexion: YT.sidePlank,
  jump: YT.jump,
  land: YT.jump,
  sprint: YT.speedDrill,
  decelerate: YT.speedDrill,
  change_direction: YT.agility,
  throw: YT.medBall,
  crawl: YT.birdDog,
  brace: YT.plank,
  breathe: YT.recovery,
  locomotion: YT.zone2,
  core: YT.plank,
  mobility: YT.mobility,
};

const CATEGORY_VIDEO_IDS: Record<DatabaseCategory, string> = {
  movement_prep: YT.mobility,
  lower_body: YT.backSquat,
  upper_body: YT.benchPress,
  power: YT.jump,
  speed: YT.speedDrill,
  core: YT.plank,
  conditioning: YT.zone2,
  recovery: YT.recovery,
};

const DEFAULT_VIDEO_ID = YT.mobility;

/** Keyword rules — first match wins (most specific patterns first) */
const KEYWORD_VIDEO_RULES: Array<{ pattern: RegExp; videoId: string }> = [
  { pattern: /snatch|clean|jerk|olympic/, videoId: YT.hangClean },
  { pattern: /swim|pool|aqua/, videoId: YT.zone2 },
  { pattern: /breath|breathing|parasympathetic/, videoId: YT.recovery },
  { pattern: /foam|roll|lacrosse/, videoId: YT.mobility },
  { pattern: /stretch|mobility|flow|pigeon|child/, videoId: YT.mobility },
  { pattern: /sprint|agility|cut|shuffle|carioca|skip|ankling|hill/, videoId: YT.speedDrill },
  { pattern: /jump|bound|plyo|hop|leap/, videoId: YT.jump },
  { pattern: /throw|slam|toss|med-ball|medicine/, videoId: YT.medBall },
  { pattern: /sled|prowler|drag|push/, videoId: YT.sledCarry },
  { pattern: /carry|farmer|suitcase|waiter/, videoId: YT.sledCarry },
  { pattern: /bike|erg|spin|rower|ski|assault|conditioning|zone|walk|run|jog|march|ruck/, videoId: YT.zone2 },
  { pattern: /plank|dead-bug|pallof|anti-?extension|hollow|bird-dog/, videoId: YT.plank },
  { pattern: /pull-?up|chin-?up|pulldown|row|pull/, videoId: YT.pullUp },
  { pattern: /bench|press|push-?up|dip|fly|raise|press/, videoId: YT.benchPress },
  { pattern: /deadlift|rdl|hinge|good-morning|swing|hip-thrust|bridge/, videoId: YT.deadlift },
  { pattern: /squat|lunge|split|step-up|leg-press/, videoId: YT.bodyweightSquat },
  { pattern: /curl|extension|hamstring|quad|calf|vmo|nordic/, videoId: YT.nordic },
  { pattern: /get-up|turkish|rotation|rotate|twist|woodchop/, videoId: YT.copenhagen },
  { pattern: /neck|face-pull|band|external-rotation/, videoId: YT.facePull },
  { pattern: /recovery|reset|restore|legs-up/, videoId: YT.recovery },
];

function normalizeSubcategory(value: string): string {
  return value.toLowerCase().trim();
}

function matchKeywordVideo(exercise: MasterExercise): string | null {
  const haystack = `${exercise.id} ${exercise.name} ${exercise.subcategory}`.toLowerCase();
  for (const rule of KEYWORD_VIDEO_RULES) {
    if (rule.pattern.test(haystack)) {
      return rule.videoId;
    }
  }
  return null;
}

function matchSubcategoryVideo(subcategory: string): string | null {
  const key = normalizeSubcategory(subcategory);
  if (SUBCATEGORY_VIDEO_IDS[key]) return SUBCATEGORY_VIDEO_IDS[key];
  for (const [label, videoId] of Object.entries(SUBCATEGORY_VIDEO_IDS)) {
    if (key.includes(label)) return videoId;
  }
  return null;
}

function relatedVideoIds(exercise: MasterExercise): string[] {
  return [
    ...exercise.regressions,
    ...exercise.alternatives,
    ...exercise.progressions,
  ];
}

export function resolveExerciseVideoId(
  exercise: MasterExercise,
  catalog?: Map<string, MasterExercise>
): { videoId: string; source: VideoSource } {
  if (EXERCISE_VIDEO_IDS[exercise.id]) {
    return { videoId: EXERCISE_VIDEO_IDS[exercise.id], source: "exercise" };
  }

  const seen = new Set<string>([exercise.id]);
  const queue = relatedVideoIds(exercise);

  while (queue.length > 0) {
    const relatedId = queue.shift()!;
    if (seen.has(relatedId)) continue;
    seen.add(relatedId);

    if (EXERCISE_VIDEO_IDS[relatedId]) {
      return { videoId: EXERCISE_VIDEO_IDS[relatedId], source: "related" };
    }

    const related = catalog?.get(relatedId);
    if (related) {
      queue.push(...relatedVideoIds(related));
    }
  }

  const keyword = matchKeywordVideo(exercise);
  if (keyword) {
    return { videoId: keyword, source: "keyword" };
  }

  const subcategory = matchSubcategoryVideo(exercise.subcategory);
  if (subcategory) {
    return { videoId: subcategory, source: "subcategory" };
  }

  const pattern = PATTERN_VIDEO_IDS[exercise.movementPattern];
  if (pattern) {
    return { videoId: pattern, source: "pattern" };
  }

  const category = CATEGORY_VIDEO_IDS[exercise.databaseCategory];
  if (category) {
    return { videoId: category, source: "category" };
  }

  return { videoId: DEFAULT_VIDEO_ID, source: "default" };
}

export function resolveExerciseVideoUrl(
  exercise: MasterExercise,
  catalog?: Map<string, MasterExercise>
): string {
  const { videoId } = resolveExerciseVideoId(exercise, catalog);
  return youtubeWatchUrl(videoId);
}

export function buildExerciseCatalog(
  exercises: MasterExercise[]
): Map<string, MasterExercise> {
  return new Map(exercises.map((exercise) => [exercise.id, exercise]));
}
