import { defineMaster } from "../data/exercises/_masterBuilder";
import type { CompactExerciseInput } from "../types/masterExercise";

export { defineMaster };

export function getSupplementaryExercises(): CompactExerciseInput[] {
  return SUPPLEMENTARY_EXERCISES;
}

const SUPPLEMENTARY_EXERCISES: CompactExerciseInput[] = [
  {
    id: "diaphragmatic-breathing",
    name: "Diaphragmatic Breathing",
    databaseCategory: "movement_prep",
    subcategory: "Breathing",
    movementPattern: "breathe",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility",
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [],
    contraindications: [],
    progressions: [
      "crocodile-breathing"
    ],
    regressions: [
      "box-breathing"
    ],
    alternatives: [
      "90-90-breathing-drill"
    ],
  },
  {
    id: "box-breathing",
    name: "Box Breathing",
    databaseCategory: "movement_prep",
    subcategory: "Breathing",
    movementPattern: "breathe",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 4,
    recoveryCost: 2,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [],
    contraindications: [],
    progressions: [
      "diaphragmatic-breathing"
    ],
    regressions: [
      "nasal-breathing-walk"
    ],
    alternatives: [
      "crocodile-breathing"
    ],
  },
  {
    id: "crocodile-breathing",
    name: "Crocodile Breathing",
    databaseCategory: "movement_prep",
    subcategory: "Breathing",
    movementPattern: "breathe",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [],
    progressions: [
      "diaphragmatic-breathing"
    ],
    regressions: [
      "supine-breathing-hold"
    ],
    alternatives: [
      "box-breathing"
    ],
  },
  {
    id: "90-90-breathing-drill",
    name: "90/90 Breathing Drill",
    databaseCategory: "movement_prep",
    subcategory: "Breathing",
    movementPattern: "breathe",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility",
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "wall-breathing-bridge"
    ],
    regressions: [
      "diaphragmatic-breathing"
    ],
    alternatives: [
      "crocodile-breathing"
    ],
  },
  {
    id: "wall-breathing-bridge",
    name: "Wall Breathing Bridge",
    databaseCategory: "movement_prep",
    subcategory: "Breathing",
    movementPattern: "breathe",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "90-90-breathing-drill"
    ],
    regressions: [
      "diaphragmatic-breathing"
    ],
    alternatives: [
      "box-breathing"
    ],
  },
  {
    id: "foam-roll-quads",
    name: "Foam Roll Quads",
    databaseCategory: "movement_prep",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility",
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 3,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [],
    contraindications: [
      "knee"
    ],
    progressions: [
      "foam-roll-rectus-femoris"
    ],
    regressions: [
      "lacrosse-ball-quad"
    ],
    alternatives: [
      "spanish-squat"
    ],
  },
  {
    id: "foam-roll-hamstrings",
    name: "Foam Roll Hamstrings",
    databaseCategory: "movement_prep",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 3,
    primaryMuscles: [
      "hamstrings"
    ],
    secondaryMuscles: [],
    contraindications: [],
    progressions: [
      "jefferson-curl"
    ],
    regressions: [
      "lacrosse-ball-hamstring"
    ],
    alternatives: [
      "romanian-deadlift"
    ],
  },
  {
    id: "foam-roll-glutes",
    name: "Foam Roll Glutes",
    databaseCategory: "movement_prep",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 3,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [],
    contraindications: [
      "hip"
    ],
    progressions: [
      "lacrosse-ball-piriformis"
    ],
    regressions: [
      "figure-four-stretch"
    ],
    alternatives: [
      "hip-cars"
    ],
  },
  {
    id: "foam-roll-t-spine",
    name: "Foam Roll T-Spine",
    databaseCategory: "movement_prep",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 3,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "thoracic-extension-roller"
    ],
    regressions: [
      "cat-cow-flow"
    ],
    alternatives: [
      "t-spine-rotation"
    ],
  },
  {
    id: "foam-roll-lats",
    name: "Foam Roll Lats",
    databaseCategory: "movement_prep",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 3,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "lat-stretch-wall"
    ],
    regressions: [
      "band-pull-apart"
    ],
    alternatives: [
      "shoulder-cars"
    ],
  },
  {
    id: "foam-roll-calves",
    name: "Foam Roll Calves",
    databaseCategory: "movement_prep",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 6,
    recoveryCost: 2,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "lacrosse-ball-foot"
    ],
    regressions: [
      "calf-stretch-wall"
    ],
    alternatives: [
      "ankle-cars"
    ],
  },
  {
    id: "lacrosse-ball-foot",
    name: "Lacrosse Ball Foot Release",
    databaseCategory: "movement_prep",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 6,
    recoveryCost: 2,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "toe-yoga"
    ],
    regressions: [
      "foam-roll-calves"
    ],
    alternatives: [
      "ankle-cars"
    ],
  },
  {
    id: "lacrosse-ball-piriformis",
    name: "Lacrosse Ball Piriformis",
    databaseCategory: "movement_prep",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "figure-four-stretch"
    ],
    regressions: [
      "foam-roll-glutes"
    ],
    alternatives: [
      "90-90-hip-switch"
    ],
  },
  {
    id: "miniband-glute-bridge",
    name: "Mini-Band Glute Bridge",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "hinge",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility",
      "develop_lower_force"
    ],
    difficulty: 1,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [],
    progressions: [
      "glute-bridge-march"
    ],
    regressions: [
      "glute-bridge"
    ],
    alternatives: [
      "hip-hinge-dowel"
    ],
  },
  {
    id: "miniband-clamshell",
    name: "Mini-Band Clamshell",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "side-lying-hip-abduction"
    ],
    regressions: [
      "seated-90-90"
    ],
    alternatives: [
      "monster-walk"
    ],
  },
  {
    id: "miniband-monster-walk",
    name: "Mini-Band Monster Walk",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility",
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 12,
    recoveryCost: 6,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "hip",
      "knee"
    ],
    progressions: [
      "lateral-band-walk"
    ],
    regressions: [
      "miniband-clamshell"
    ],
    alternatives: [
      "monster-walk-forward"
    ],
  },
  {
    id: "miniband-lateral-walk",
    name: "Mini-Band Lateral Walk",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 12,
    recoveryCost: 6,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "hip",
      "knee"
    ],
    progressions: [
      "monster-walk-forward"
    ],
    regressions: [
      "miniband-clamshell"
    ],
    alternatives: [
      "cossack-squat"
    ],
  },
  {
    id: "glute-bridge-march",
    name: "Glute Bridge March",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "hinge",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 14,
    recoveryCost: 7,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "single-leg-glute-bridge"
    ],
    regressions: [
      "miniband-glute-bridge"
    ],
    alternatives: [
      "glute-bridge"
    ],
  },
  {
    id: "scapular-activation-series",
    name: "Scapular Activation Series",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "pull",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility",
      "develop_upper_force"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "back",
      "shoulders"
    ],
    secondaryMuscles: [],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "scap-push-up"
    ],
    regressions: [
      "wall-slide"
    ],
    alternatives: [
      "band-pull-apart"
    ],
  },
  {
    id: "inchworm",
    name: "Inchworm",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility",
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 15,
    recoveryCost: 8,
    primaryMuscles: [
      "hamstrings"
    ],
    secondaryMuscles: [
      "core",
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "walkout-plank"
    ],
    regressions: [
      "cat-cow-flow"
    ],
    alternatives: [
      "worlds-greatest-stretch"
    ],
  },
  {
    id: "cat-cow-flow",
    name: "Cat-Cow Flow",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility",
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 6,
    recoveryCost: 2,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "quadruped-rock-back"
    ],
    regressions: [
      "diaphragmatic-breathing"
    ],
    alternatives: [
      "bird-dog"
    ],
  },
  {
    id: "quadruped-rock-back",
    name: "Quadruped Rock Back",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 6,
    recoveryCost: 2,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "childs-pose-rock"
    ],
    regressions: [
      "cat-cow-flow"
    ],
    alternatives: [
      "deep-squat-hold"
    ],
  },
  {
    id: "contralateral-march",
    name: "Contralateral March",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 1,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "hip_flexors"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: ["hip", "knee"],
    progressions: [
      "march-skip"
    ],
    regressions: [
      "ipsilateral-march"
    ],
    alternatives: [
      "a-skip"
    ],
  },
  {
    id: "ipsilateral-march",
    name: "Ipsilateral March",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 12,
    recoveryCost: 6,
    primaryMuscles: [
      "hip_flexors"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: ["hip", "knee"],
    progressions: [
      "contralateral-march"
    ],
    regressions: [
      "diaphragmatic-breathing"
    ],
    alternatives: [
      "rack-march"
    ],
  },
  {
    id: "ankle-bounce-prep",
    name: "Ankle Bounce Prep",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "jump",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 1,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "pogo-hop"
    ],
    regressions: [
      "ankle-cars"
    ],
    alternatives: [
      "standing-calf-raise"
    ],
  },
  {
    id: "hip-flexor-band-activation",
    name: "Hip Flexor Band Activation",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "hip_flexors"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "standing-hip-flexor-march"
    ],
    regressions: [
      "half-kneeling-hip-flexor"
    ],
    alternatives: [
      "a-skip"
    ],
  },
  {
    id: "standing-hip-flexor-march",
    name: "Standing Hip Flexor March",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 12,
    recoveryCost: 6,
    primaryMuscles: [
      "hip_flexors"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "a-skip"
    ],
    regressions: [
      "hip-flexor-band-activation"
    ],
    alternatives: [
      "march-skip"
    ],
  },
  {
    id: "thoracic-extension-roller",
    name: "Thoracic Extension on Roller",
    databaseCategory: "movement_prep",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back",
      "shoulder"
    ],
    progressions: [
      "open-book-stretch"
    ],
    regressions: [
      "foam-roll-t-spine"
    ],
    alternatives: [
      "t-spine-rotation"
    ],
  },
  {
    id: "open-book-stretch",
    name: "Open Book Stretch",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "rotate",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "thoracic-windmill"
    ],
    regressions: [
      "cat-cow-flow"
    ],
    alternatives: [
      "t-spine-rotation"
    ],
  },
  {
    id: "dowel-overhead-squat-screen",
    name: "Dowel Overhead Squat Screen",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "squat",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 12,
    recoveryCost: 6,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "shoulders",
      "core"
    ],
    contraindications: [
      "shoulder",
      "knee"
    ],
    progressions: [
      "overhead-squat"
    ],
    regressions: [
      "goblet-squat"
    ],
    alternatives: [
      "deep-squat-hold"
    ],
  },
  {
    id: "lateral-lunge-prep",
    name: "Lateral Lunge Prep",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "lunge",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 12,
    recoveryCost: 6,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "knee",
      "hip"
    ],
    progressions: [
      "lateral-lunge"
    ],
    regressions: [
      "cossack-squat"
    ],
    alternatives: [
      "split-squat"
    ],
  },
  {
    id: "single-leg-balance-prep",
    name: "Single-Leg Balance Prep",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "calves",
      "core"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "single-leg-rdl"
    ],
    regressions: [
      "ankle-cars"
    ],
    alternatives: [
      "split-squat"
    ],
  },
  {
    id: "power-skip-prep",
    name: "Power Skip Prep",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 2,
    fatigueCost: 18,
    recoveryCost: 10,
    primaryMuscles: [
      "hip_flexors",
      "calves"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "a-skip"
    ],
    regressions: [
      "contralateral-march"
    ],
    alternatives: [
      "march-skip"
    ],
  },
  {
    id: "touchdown-skip-prep",
    name: "Touchdown Skip Prep",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 16,
    recoveryCost: 9,
    primaryMuscles: [
      "hip_flexors"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "b-skip"
    ],
    regressions: [
      "power-skip-prep"
    ],
    alternatives: [
      "a-skip"
    ],
  },
  {
    id: "breathing-ladder-warmup",
    name: "Breathing Ladder Warmup",
    databaseCategory: "movement_prep",
    subcategory: "Breathing",
    movementPattern: "breathe",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "develop_capacity"
    ],
    difficulty: 2,
    fatigueCost: 12,
    recoveryCost: 6,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [],
    contraindications: [],
    progressions: [
      "box-breathing"
    ],
    regressions: [
      "diaphragmatic-breathing"
    ],
    alternatives: [
      "nasal-breathing-walk"
    ],
  },
  {
    id: "nasal-breathing-walk",
    name: "Nasal Breathing Walk",
    databaseCategory: "movement_prep",
    subcategory: "Breathing",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "develop_capacity"
    ],
    difficulty: 1,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [],
    progressions: [
      "zone2-run"
    ],
    regressions: [
      "breathing-ladder-warmup"
    ],
    alternatives: [
      "incline-walk-zone2"
    ],
  },
  {
    id: "prone-hip-extension-hold",
    name: "Prone Hip Extension Hold",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "hinge",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "glute-bridge"
    ],
    regressions: [
      "bird-dog"
    ],
    alternatives: [
      "hip-hinge-dowel"
    ],
  },
  {
    id: "prone-y-raise",
    name: "Prone Y Raise",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "pull",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "develop_upper_force"
    ],
    difficulty: 1,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "shoulders",
      "back"
    ],
    secondaryMuscles: [],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "ytw"
    ],
    regressions: [
      "scapular-activation-series"
    ],
    alternatives: [
      "face-pull"
    ],
  },
  {
    id: "banded-hip-distraction",
    name: "Banded Hip Distraction",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "hip_flexors",
      "glutes"
    ],
    secondaryMuscles: [],
    contraindications: [
      "hip"
    ],
    progressions: [
      "couch-stretch"
    ],
    regressions: [
      "half-kneeling-hip-flexor"
    ],
    alternatives: [
      "90-90-hip-switch"
    ],
  },
  {
    id: "walkout-plank",
    name: "Walkout Plank",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "core",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 14,
    recoveryCost: 7,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "inchworm"
    ],
    regressions: [
      "plank"
    ],
    alternatives: [
      "bear-crawl"
    ],
  },
  {
    id: "monster-walk-forward",
    name: "Monster Walk Forward",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 14,
    recoveryCost: 7,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "miniband-monster-walk"
    ],
    regressions: [
      "miniband-lateral-walk"
    ],
    alternatives: [
      "lateral-band-walk"
    ],
  },
  {
    id: "lateral-band-walk",
    name: "Lateral Band Walk",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 14,
    recoveryCost: 7,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "hip",
      "knee"
    ],
    progressions: [
      "miniband-lateral-walk"
    ],
    regressions: [
      "miniband-clamshell"
    ],
    alternatives: [
      "cossack-squat"
    ],
  },
  {
    id: "supine-breathing-hold",
    name: "Supine Breathing Hold",
    databaseCategory: "movement_prep",
    subcategory: "Breathing",
    movementPattern: "breathe",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [],
    contraindications: [],
    progressions: [
      "crocodile-breathing"
    ],
    regressions: [
      "diaphragmatic-breathing"
    ],
    alternatives: [
      "box-breathing"
    ],
  },
  {
    id: "childs-pose-rock",
    name: "Child's Pose Rock",
    databaseCategory: "movement_prep",
    subcategory: "Coordination",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 6,
    recoveryCost: 2,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "quadruped-rock-back"
    ],
    regressions: [
      "cat-cow-flow"
    ],
    alternatives: [
      "frog-stretch"
    ],
  },
  {
    id: "toe-yoga",
    name: "Toe Yoga",
    databaseCategory: "movement_prep",
    subcategory: "Activation",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "lacrosse-ball-foot"
    ],
    regressions: [
      "ankle-cars"
    ],
    alternatives: [
      "tibialis-raise"
    ],
  },
  {
    id: "reverse-lunge",
    name: "Reverse Lunge",
    databaseCategory: "lower_body",
    subcategory: "Lunge",
    movementPattern: "lunge",
    equipment: [
      "dumbbell",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "hip"
    ],
    progressions: [
      "deficit-lunge"
    ],
    regressions: [
      "split-squat"
    ],
    alternatives: [
      "walking-lunge"
    ],
  },
  {
    id: "forward-lunge",
    name: "Forward Lunge",
    databaseCategory: "lower_body",
    subcategory: "Lunge",
    movementPattern: "lunge",
    equipment: [
      "dumbbell",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "walking-lunge"
    ],
    regressions: [
      "reverse-lunge"
    ],
    alternatives: [
      "split-squat"
    ],
  },
  {
    id: "lateral-lunge",
    name: "Lateral Lunge",
    databaseCategory: "lower_body",
    subcategory: "Lunge",
    movementPattern: "lunge",
    equipment: [
      "dumbbell",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 52,
    recoveryCost: 42,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "knee",
      "hip"
    ],
    progressions: [
      "cossack-squat"
    ],
    regressions: [
      "lateral-lunge-prep"
    ],
    alternatives: [
      "split-squat"
    ],
  },
  {
    id: "curtsy-lunge",
    name: "Curtsy Lunge",
    databaseCategory: "lower_body",
    subcategory: "Lunge",
    movementPattern: "lunge",
    equipment: [
      "dumbbell",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "glutes",
      "quads"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "hip"
    ],
    progressions: [
      "lateral-lunge"
    ],
    regressions: [
      "reverse-lunge"
    ],
    alternatives: [
      "split-squat"
    ],
  },
  {
    id: "deficit-lunge",
    name: "Deficit Lunge",
    databaseCategory: "lower_body",
    subcategory: "Lunge",
    movementPattern: "lunge",
    equipment: [
      "dumbbell",
      "box"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 62,
    recoveryCost: 52,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "barbell-reverse-lunge"
    ],
    regressions: [
      "reverse-lunge"
    ],
    alternatives: [
      "rear-foot-elevated-split-squat"
    ],
  },
  {
    id: "barbell-reverse-lunge",
    name: "Barbell Reverse Lunge",
    databaseCategory: "lower_body",
    subcategory: "Lunge",
    movementPattern: "lunge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 4,
    fatigueCost: 72,
    recoveryCost: 62,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "lower_back"
    ],
    progressions: [
      "deficit-lunge"
    ],
    regressions: [
      "reverse-lunge"
    ],
    alternatives: [
      "rear-foot-elevated-split-squat"
    ],
  },
  {
    id: "dumbbell-split-squat",
    name: "Dumbbell Split Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "rear-foot-elevated-split-squat"
    ],
    regressions: [
      "split-squat"
    ],
    alternatives: [
      "walking-lunge"
    ],
  },
  {
    id: "leg-press",
    name: "Leg Press",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "knee",
      "lower_back"
    ],
    progressions: [
      "hack-squat"
    ],
    regressions: [
      "goblet-squat"
    ],
    alternatives: [
      "high-bar-squat"
    ],
  },
  {
    id: "hack-squat",
    name: "Hack Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 70,
    recoveryCost: 60,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "leg-press"
    ],
    regressions: [
      "goblet-squat"
    ],
    alternatives: [
      "front-squat"
    ],
  },
  {
    id: "belt-squat",
    name: "Belt Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 68,
    recoveryCost: 58,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "high-bar-squat"
    ],
    regressions: [
      "goblet-squat"
    ],
    alternatives: [
      "trap-bar-deadlift"
    ],
  },
  {
    id: "safety-bar-squat",
    name: "Safety Bar Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 4,
    fatigueCost: 78,
    recoveryCost: 68,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "lower_back"
    ],
    progressions: [
      "high-bar-squat"
    ],
    regressions: [
      "front-squat"
    ],
    alternatives: [
      "trap-bar-deadlift"
    ],
  },
  {
    id: "pin-squat",
    name: "Pin Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 4,
    fatigueCost: 75,
    recoveryCost: 65,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "anderson-squat"
    ],
    regressions: [
      "paused-squat"
    ],
    alternatives: [
      "high-bar-squat"
    ],
  },
  {
    id: "heels-elevated-squat",
    name: "Heels-Elevated Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "dumbbell",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "goblet-squat"
    ],
    regressions: [
      "sit-to-stand"
    ],
    alternatives: [
      "front-squat"
    ],
  },
  {
    id: "snatch-grip-squat",
    name: "Snatch-Grip Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 4,
    fatigueCost: 72,
    recoveryCost: 62,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "shoulder",
      "lower_back"
    ],
    progressions: [
      "overhead-squat"
    ],
    regressions: [
      "high-bar-squat"
    ],
    alternatives: [
      "snatch-grip-deadlift"
    ],
  },
  {
    id: "landmine-squat",
    name: "Landmine Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "goblet-squat"
    ],
    regressions: [
      "split-squat"
    ],
    alternatives: [
      "front-squat"
    ],
  },
  {
    id: "sissy-squat",
    name: "Sissy Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 4,
    fatigueCost: 60,
    recoveryCost: 50,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "heels-elevated-squat"
    ],
    regressions: [
      "spanish-squat"
    ],
    alternatives: [
      "atg-split-squat"
    ],
  },
  {
    id: "pistol-squat",
    name: "Pistol Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "improve_skill"
    ],
    difficulty: 5,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "assisted-pistol-squat"
    ],
    regressions: [
      "split-squat"
    ],
    alternatives: [
      "atg-split-squat"
    ],
  },
  {
    id: "assisted-pistol-squat",
    name: "Assisted Pistol Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "improve_skill"
    ],
    difficulty: 4,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "pistol-squat"
    ],
    regressions: [
      "atg-split-squat"
    ],
    alternatives: [
      "split-squat"
    ],
  },
  {
    id: "peterson-step-up",
    name: "Peterson Step-Up",
    databaseCategory: "lower_body",
    subcategory: "Step",
    movementPattern: "step",
    equipment: [
      "box",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "develop_capacity"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "high-box-step-up"
    ],
    regressions: [
      "step-up"
    ],
    alternatives: [
      "spanish-squat"
    ],
  },
  {
    id: "high-box-step-up",
    name: "High Box Step-Up",
    databaseCategory: "lower_body",
    subcategory: "Step",
    movementPattern: "step",
    equipment: [
      "dumbbell",
      "box"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 62,
    recoveryCost: 52,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "rear-foot-elevated-split-squat"
    ],
    regressions: [
      "step-up"
    ],
    alternatives: [
      "walking-lunge"
    ],
  },
  {
    id: "low-box-step-up",
    name: "Low Box Step-Up",
    databaseCategory: "lower_body",
    subcategory: "Step",
    movementPattern: "step",
    equipment: [
      "dumbbell",
      "box"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 50,
    recoveryCost: 40,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "step-up"
    ],
    regressions: [
      "sit-to-stand"
    ],
    alternatives: [
      "split-squat"
    ],
  },
  {
    id: "lateral-step-up",
    name: "Lateral Step-Up",
    databaseCategory: "lower_body",
    subcategory: "Step",
    movementPattern: "step",
    equipment: [
      "dumbbell",
      "box"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "hip"
    ],
    progressions: [
      "lateral-lunge"
    ],
    regressions: [
      "step-up"
    ],
    alternatives: [
      "cossack-squat"
    ],
  },
  {
    id: "step-down",
    name: "Step-Down",
    databaseCategory: "lower_body",
    subcategory: "Step",
    movementPattern: "step",
    equipment: [
      "box",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "peterson-step-up"
    ],
    regressions: [
      "step-up"
    ],
    alternatives: [
      "single-leg-balance-prep"
    ],
  },
  {
    id: "standing-calf-raise",
    name: "Standing Calf Raise",
    databaseCategory: "lower_body",
    subcategory: "Calf",
    movementPattern: "step",
    equipment: [
      "machine",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "build_muscle",
      "develop_capacity"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "donkey-calf-raise"
    ],
    regressions: [
      "soleus-raise"
    ],
    alternatives: [
      "pogo-hop"
    ],
  },
  {
    id: "seated-calf-raise",
    name: "Seated Calf Raise",
    databaseCategory: "lower_body",
    subcategory: "Calf",
    movementPattern: "step",
    equipment: [
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "build_muscle",
      "develop_capacity"
    ],
    difficulty: 2,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [],
    contraindications: [
      "ankle",
      "knee"
    ],
    progressions: [
      "standing-calf-raise"
    ],
    regressions: [
      "soleus-raise"
    ],
    alternatives: [
      "achilles-isometric"
    ],
  },
  {
    id: "donkey-calf-raise",
    name: "Donkey Calf Raise",
    databaseCategory: "lower_body",
    subcategory: "Calf",
    movementPattern: "step",
    equipment: [
      "machine",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 38,
    recoveryCost: 28,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "standing-calf-raise"
    ],
    regressions: [
      "seated-calf-raise"
    ],
    alternatives: [
      "pogo-hop"
    ],
  },
  {
    id: "leg-extension",
    name: "Leg Extension",
    databaseCategory: "lower_body",
    subcategory: "Quad",
    movementPattern: "squat",
    equipment: [
      "machine"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 45,
    recoveryCost: 35,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [],
    contraindications: [
      "knee"
    ],
    progressions: [
      "spanish-squat"
    ],
    regressions: [
      "goblet-squat"
    ],
    alternatives: [
      "split-squat"
    ],
  },
  {
    id: "lying-leg-curl",
    name: "Lying Leg Curl",
    databaseCategory: "lower_body",
    subcategory: "Hamstring",
    movementPattern: "hinge",
    equipment: [
      "machine"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 42,
    recoveryCost: 32,
    primaryMuscles: [
      "hamstrings"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "seated-leg-curl"
    ],
    regressions: [
      "slider-hamstring-curl"
    ],
    alternatives: [
      "nordic-curl"
    ],
  },
  {
    id: "seated-leg-curl",
    name: "Seated Leg Curl",
    databaseCategory: "lower_body",
    subcategory: "Hamstring",
    movementPattern: "hinge",
    equipment: [
      "machine"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "hamstrings"
    ],
    secondaryMuscles: [],
    contraindications: [
      "knee"
    ],
    progressions: [
      "lying-leg-curl"
    ],
    regressions: [
      "slider-hamstring-curl"
    ],
    alternatives: [
      "romanian-deadlift"
    ],
  },
  {
    id: "glute-ham-raise",
    name: "Glute-Ham Raise",
    databaseCategory: "lower_body",
    subcategory: "Hamstring",
    movementPattern: "hinge",
    equipment: [
      "machine",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 4,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "hamstrings",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "nordic-curl"
    ],
    regressions: [
      "slider-hamstring-curl"
    ],
    alternatives: [
      "good-morning"
    ],
  },
  {
    id: "reverse-hyper",
    name: "Reverse Hyper",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "restore_recovery"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "glutes",
      "hamstrings"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "barbell-hip-thrust"
    ],
    regressions: [
      "glute-bridge"
    ],
    alternatives: [
      "good-morning"
    ],
  },
  {
    id: "back-extension",
    name: "Back Extension",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "machine",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "back",
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "reverse-hyper"
    ],
    regressions: [
      "glute-bridge"
    ],
    alternatives: [
      "good-morning"
    ],
  },
  {
    id: "cable-pull-through",
    name: "Cable Pull-Through",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "cable"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 50,
    recoveryCost: 40,
    primaryMuscles: [
      "glutes",
      "hamstrings"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "romanian-deadlift"
    ],
    regressions: [
      "hip-hinge-dowel"
    ],
    alternatives: [
      "barbell-hip-thrust"
    ],
  },
  {
    id: "stiff-leg-deadlift",
    name: "Stiff-Leg Deadlift",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 4,
    fatigueCost: 75,
    recoveryCost: 65,
    primaryMuscles: [
      "hamstrings",
      "glutes"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "deficit-deadlift"
    ],
    regressions: [
      "romanian-deadlift"
    ],
    alternatives: [
      "conventional-deadlift"
    ],
  },
  {
    id: "paused-deadlift",
    name: "Paused Deadlift",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 5,
    fatigueCost: 85,
    recoveryCost: 75,
    primaryMuscles: [
      "hamstrings",
      "glutes"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "deficit-deadlift"
    ],
    regressions: [
      "conventional-deadlift"
    ],
    alternatives: [
      "trap-bar-deadlift"
    ],
  },
  {
    id: "rack-pull",
    name: "Rack Pull",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 4,
    fatigueCost: 78,
    recoveryCost: 68,
    primaryMuscles: [
      "glutes",
      "back"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "block-pull"
    ],
    regressions: [
      "conventional-deadlift"
    ],
    alternatives: [
      "trap-bar-deadlift"
    ],
  },
  {
    id: "block-pull",
    name: "Block Pull",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 4,
    fatigueCost: 80,
    recoveryCost: 70,
    primaryMuscles: [
      "glutes",
      "back"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "rack-pull"
    ],
    regressions: [
      "conventional-deadlift"
    ],
    alternatives: [
      "sumo-deadlift"
    ],
  },
  {
    id: "frog-pump",
    name: "Frog Pump",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 1,
    fatigueCost: 25,
    recoveryCost: 15,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [],
    progressions: [
      "glute-bridge"
    ],
    regressions: [
      "miniband-glute-bridge"
    ],
    alternatives: [
      "barbell-hip-thrust"
    ],
  },
  {
    id: "banded-hip-thrust",
    name: "Banded Hip Thrust",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "barbell-hip-thrust"
    ],
    regressions: [
      "glute-bridge"
    ],
    alternatives: [
      "single-leg-hip-thrust"
    ],
  },
  {
    id: "hip-thrust-machine",
    name: "Hip Thrust Machine",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "machine"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 60,
    recoveryCost: 50,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "barbell-hip-thrust"
    ],
    regressions: [
      "banded-hip-thrust"
    ],
    alternatives: [
      "glute-bridge"
    ],
  },
  {
    id: "cable-kickback",
    name: "Cable Kickback",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "cable"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "glute-kickback-machine"
    ],
    regressions: [
      "frog-pump"
    ],
    alternatives: [
      "barbell-hip-thrust"
    ],
  },
  {
    id: "glute-kickback-machine",
    name: "Glute Kickback Machine",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "machine"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 38,
    recoveryCost: 28,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [],
    contraindications: [
      "hip",
      "lower_back"
    ],
    progressions: [
      "cable-kickback"
    ],
    regressions: [
      "frog-pump"
    ],
    alternatives: [
      "barbell-hip-thrust"
    ],
  },
  {
    id: "dumbbell-hip-thrust",
    name: "Dumbbell Hip Thrust",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "barbell-hip-thrust"
    ],
    regressions: [
      "glute-bridge"
    ],
    alternatives: [
      "banded-hip-thrust"
    ],
  },
  {
    id: "landmine-rdl",
    name: "Landmine RDL",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 62,
    recoveryCost: 52,
    primaryMuscles: [
      "hamstrings",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "romanian-deadlift"
    ],
    regressions: [
      "single-leg-rdl"
    ],
    alternatives: [
      "trap-bar-deadlift"
    ],
  },
  {
    id: "single-leg-glute-bridge",
    name: "Single-Leg Glute Bridge",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 45,
    recoveryCost: 35,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "single-leg-hip-thrust"
    ],
    regressions: [
      "glute-bridge-march"
    ],
    alternatives: [
      "glute-bridge"
    ],
  },
  {
    id: "single-leg-press",
    name: "Single-Leg Press",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "rear-foot-elevated-split-squat"
    ],
    regressions: [
      "split-squat"
    ],
    alternatives: [
      "leg-press"
    ],
  },
  {
    id: "hip-abduction-machine",
    name: "Hip Abduction Machine",
    databaseCategory: "lower_body",
    subcategory: "Accessory",
    movementPattern: "mobility",
    equipment: [
      "machine"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 1,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "side-lying-hip-abduction"
    ],
    regressions: [
      "miniband-clamshell"
    ],
    alternatives: [
      "lateral-band-walk"
    ],
  },
  {
    id: "hip-adduction-machine",
    name: "Hip Adduction Machine",
    databaseCategory: "lower_body",
    subcategory: "Accessory",
    movementPattern: "mobility",
    equipment: [
      "machine"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 1,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "hip_flexors"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "hip",
      "knee"
    ],
    progressions: [
      "copenhagen-plank"
    ],
    regressions: [
      "cossack-squat"
    ],
    alternatives: [
      "lateral-lunge"
    ],
  },
  {
    id: "pendulum-squat",
    name: "Pendulum Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 72,
    recoveryCost: 62,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "hack-squat"
    ],
    regressions: [
      "leg-press"
    ],
    alternatives: [
      "front-squat"
    ],
  },
  {
    id: "tempo-back-squat",
    name: "Tempo Back Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 4,
    fatigueCost: 78,
    recoveryCost: 68,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "lower_back"
    ],
    progressions: [
      "paused-squat"
    ],
    regressions: [
      "high-bar-squat"
    ],
    alternatives: [
      "front-squat"
    ],
  },
  {
    id: "dumbbell-romanian-deadlift",
    name: "Dumbbell Romanian Deadlift",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "hamstrings",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "romanian-deadlift"
    ],
    regressions: [
      "kettlebell-deadlift"
    ],
    alternatives: [
      "single-leg-rdl"
    ],
  },
  {
    id: "trap-bar-rdl",
    name: "Trap Bar RDL",
    databaseCategory: "lower_body",
    subcategory: "Hinge",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "hamstrings",
      "glutes"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "romanian-deadlift"
    ],
    regressions: [
      "trap-bar-deadlift"
    ],
    alternatives: [
      "single-leg-rdl"
    ],
  },
  {
    id: "barbell-walking-lunge",
    name: "Barbell Walking Lunge",
    databaseCategory: "lower_body",
    subcategory: "Lunge",
    movementPattern: "lunge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 4,
    fatigueCost: 70,
    recoveryCost: 60,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "lower_back"
    ],
    progressions: [
      "deficit-lunge"
    ],
    regressions: [
      "walking-lunge"
    ],
    alternatives: [
      "rear-foot-elevated-split-squat"
    ],
  },
  {
    id: "smith-machine-squat",
    name: "Smith Machine Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "leg-press"
    ],
    regressions: [
      "goblet-squat"
    ],
    alternatives: [
      "high-bar-squat"
    ],
  },
  {
    id: "smith-machine-split-squat",
    name: "Smith Machine Split Squat",
    databaseCategory: "lower_body",
    subcategory: "Squat",
    movementPattern: "squat",
    equipment: [
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 62,
    recoveryCost: 52,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "rear-foot-elevated-split-squat"
    ],
    regressions: [
      "dumbbell-split-squat"
    ],
    alternatives: [
      "split-squat"
    ],
  },
  {
    id: "close-grip-bench",
    name: "Close-Grip Bench Press",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 68,
    recoveryCost: 58,
    primaryMuscles: [
      "triceps",
      "chest"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "elbow",
      "wrist"
    ],
    progressions: [
      "floor-press"
    ],
    regressions: [
      "bench-press"
    ],
    alternatives: [
      "dips"
    ],
  },
  {
    id: "incline-bench-press",
    name: "Incline Bench Press",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "barbell",
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 70,
    recoveryCost: 60,
    primaryMuscles: [
      "chest",
      "shoulders"
    ],
    secondaryMuscles: [
      "triceps"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "bench-press"
    ],
    regressions: [
      "incline-dumbbell-press"
    ],
    alternatives: [
      "landmine-press"
    ],
  },
  {
    id: "decline-bench-press",
    name: "Decline Bench Press",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 68,
    recoveryCost: 58,
    primaryMuscles: [
      "chest",
      "triceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "bench-press"
    ],
    regressions: [
      "floor-press"
    ],
    alternatives: [
      "dips"
    ],
  },
  {
    id: "incline-dumbbell-press",
    name: "Incline Dumbbell Press",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 62,
    recoveryCost: 52,
    primaryMuscles: [
      "chest",
      "shoulders"
    ],
    secondaryMuscles: [
      "triceps"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "incline-bench-press"
    ],
    regressions: [
      "dumbbell-bench-press"
    ],
    alternatives: [
      "landmine-press"
    ],
  },
  {
    id: "dumbbell-bench-press",
    name: "Dumbbell Bench Press",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "chest",
      "triceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "bench-press"
    ],
    regressions: [
      "floor-press"
    ],
    alternatives: [
      "push-up"
    ],
  },
  {
    id: "dumbbell-fly",
    name: "Dumbbell Fly",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 45,
    recoveryCost: 35,
    primaryMuscles: [
      "chest"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "cable-fly"
    ],
    regressions: [
      "push-up"
    ],
    alternatives: [
      "bench-press"
    ],
  },
  {
    id: "cable-fly",
    name: "Cable Fly",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "cable"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 42,
    recoveryCost: 32,
    primaryMuscles: [
      "chest"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "dumbbell-fly"
    ],
    regressions: [
      "push-up"
    ],
    alternatives: [
      "bench-press"
    ],
  },
  {
    id: "pec-deck",
    name: "Pec Deck",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "machine"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 1,
    fatigueCost: 38,
    recoveryCost: 28,
    primaryMuscles: [
      "chest"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "cable-fly"
    ],
    regressions: [
      "dumbbell-fly"
    ],
    alternatives: [
      "push-up"
    ],
  },
  {
    id: "arnold-press",
    name: "Arnold Press",
    databaseCategory: "upper_body",
    subcategory: "Vertical Push",
    movementPattern: "push",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 60,
    recoveryCost: 50,
    primaryMuscles: [
      "shoulders"
    ],
    secondaryMuscles: [
      "triceps"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "overhead-press"
    ],
    regressions: [
      "landmine-press"
    ],
    alternatives: [
      "push-press"
    ],
  },
  {
    id: "dumbbell-shoulder-press",
    name: "Dumbbell Shoulder Press",
    databaseCategory: "upper_body",
    subcategory: "Vertical Push",
    movementPattern: "push",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 62,
    recoveryCost: 52,
    primaryMuscles: [
      "shoulders",
      "triceps"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "overhead-press"
    ],
    regressions: [
      "landmine-press"
    ],
    alternatives: [
      "push-press"
    ],
  },
  {
    id: "seated-dumbbell-press",
    name: "Seated Dumbbell Press",
    databaseCategory: "upper_body",
    subcategory: "Vertical Push",
    movementPattern: "push",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "shoulders",
      "triceps"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder",
      "lower_back"
    ],
    progressions: [
      "dumbbell-shoulder-press"
    ],
    regressions: [
      "landmine-press"
    ],
    alternatives: [
      "overhead-press"
    ],
  },
  {
    id: "half-kneeling-press",
    name: "Half-Kneeling Dumbbell Press",
    databaseCategory: "upper_body",
    subcategory: "Vertical Push",
    movementPattern: "push",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force"
    ],
    difficulty: 2,
    fatigueCost: 52,
    recoveryCost: 42,
    primaryMuscles: [
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "landmine-press"
    ],
    regressions: [
      "wall-slide"
    ],
    alternatives: [
      "overhead-press"
    ],
  },
  {
    id: "pike-push-up",
    name: "Pike Push-Up",
    databaseCategory: "upper_body",
    subcategory: "Vertical Push",
    movementPattern: "push",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "shoulders",
      "triceps"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "handstand-push-up"
    ],
    regressions: [
      "feet-elevated-push-up"
    ],
    alternatives: [
      "overhead-press"
    ],
  },
  {
    id: "deficit-push-up",
    name: "Deficit Push-Up",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "bodyweight",
      "box"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 45,
    recoveryCost: 35,
    primaryMuscles: [
      "chest",
      "triceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "ring-push-up"
    ],
    regressions: [
      "push-up"
    ],
    alternatives: [
      "bench-press"
    ],
  },
  {
    id: "ring-dips",
    name: "Ring Dips",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "rings"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 4,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "chest",
      "triceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder",
      "elbow"
    ],
    progressions: [
      "dips"
    ],
    regressions: [
      "ring-push-up"
    ],
    alternatives: [
      "muscle-up"
    ],
  },
  {
    id: "bench-dips",
    name: "Bench Dips",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "bodyweight",
      "box"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force"
    ],
    difficulty: 2,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "triceps",
      "chest"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder",
      "elbow"
    ],
    progressions: [
      "dips"
    ],
    regressions: [
      "push-up"
    ],
    alternatives: [
      "close-grip-bench"
    ],
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    databaseCategory: "upper_body",
    subcategory: "Vertical Pull",
    movementPattern: "pull",
    equipment: [
      "cable",
      "machine"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 50,
    recoveryCost: 40,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "pull-up"
    ],
    regressions: [
      "band-assisted-pull-up"
    ],
    alternatives: [
      "chest-supported-row"
    ],
  },
  {
    id: "neutral-grip-pulldown",
    name: "Neutral-Grip Pulldown",
    databaseCategory: "upper_body",
    subcategory: "Vertical Pull",
    movementPattern: "pull",
    equipment: [
      "cable"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "lat-pulldown"
    ],
    regressions: [
      "pull-up"
    ],
    alternatives: [
      "chin-up"
    ],
  },
  {
    id: "straight-arm-pulldown",
    name: "Straight-Arm Pulldown",
    databaseCategory: "upper_body",
    subcategory: "Vertical Pull",
    movementPattern: "pull",
    equipment: [
      "cable"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "triceps"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "lat-pulldown"
    ],
    regressions: [
      "pull-up"
    ],
    alternatives: [
      "inverted-row"
    ],
  },
  {
    id: "cable-row",
    name: "Seated Cable Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "cable"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 52,
    recoveryCost: 42,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "barbell-row"
    ],
    regressions: [
      "chest-supported-row"
    ],
    alternatives: [
      "inverted-row"
    ],
  },
  {
    id: "t-bar-row",
    name: "T-Bar Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "barbell-row"
    ],
    regressions: [
      "meadows-row"
    ],
    alternatives: [
      "chest-supported-row"
    ],
  },
  {
    id: "landmine-row",
    name: "Landmine Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "single-arm-row"
    ],
    regressions: [
      "chest-supported-row"
    ],
    alternatives: [
      "inverted-row"
    ],
  },
  {
    id: "chest-supported-dumbbell-row",
    name: "Chest-Supported Dumbbell Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "chest-supported-row"
    ],
    regressions: [
      "inverted-row"
    ],
    alternatives: [
      "barbell-row"
    ],
  },
  {
    id: "dumbbell-row",
    name: "Dumbbell Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "single-arm-row"
    ],
    regressions: [
      "chest-supported-row"
    ],
    alternatives: [
      "inverted-row"
    ],
  },
  {
    id: "cable-face-pull-row",
    name: "Cable Face Pull Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "cable"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "back",
      "shoulders"
    ],
    secondaryMuscles: [
      "biceps"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "face-pull"
    ],
    regressions: [
      "band-pull-apart"
    ],
    alternatives: [
      "chest-supported-row"
    ],
  },
  {
    id: "ring-row",
    name: "Ring Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "rings"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "inverted-row"
    ],
    regressions: [
      "pull-up"
    ],
    alternatives: [
      "chest-supported-row"
    ],
  },
  {
    id: "feet-elevated-row",
    name: "Feet Elevated Inverted Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force"
    ],
    difficulty: 3,
    fatigueCost: 52,
    recoveryCost: 42,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "pull-up"
    ],
    regressions: [
      "inverted-row"
    ],
    alternatives: [
      "weighted-pull-up"
    ],
  },
  {
    id: "band-row",
    name: "Band Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force"
    ],
    difficulty: 1,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "inverted-row"
    ],
    regressions: [
      "scap-pull-up"
    ],
    alternatives: [
      "chest-supported-row"
    ],
  },
  {
    id: "bent-over-dumbbell-reverse-fly",
    name: "Bent-Over Dumbbell Reverse Fly",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle",
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "shoulders",
      "back"
    ],
    secondaryMuscles: [],
    contraindications: [
      "shoulder",
      "lower_back"
    ],
    progressions: [
      "face-pull"
    ],
    regressions: [
      "ytw"
    ],
    alternatives: [
      "band-pull-apart"
    ],
  },
  {
    id: "cable-reverse-fly",
    name: "Cable Reverse Fly",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "cable"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "shoulders",
      "back"
    ],
    secondaryMuscles: [],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "bent-over-dumbbell-reverse-fly"
    ],
    regressions: [
      "face-pull"
    ],
    alternatives: [
      "band-pull-apart"
    ],
  },
  {
    id: "barbell-shrug",
    name: "Barbell Shrug",
    databaseCategory: "upper_body",
    subcategory: "Accessory",
    movementPattern: "pull",
    equipment: [
      "barbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "dumbbell-shrug"
    ],
    regressions: [
      "farmer-carry"
    ],
    alternatives: [
      "trap-bar-deadlift"
    ],
  },
  {
    id: "dumbbell-shrug",
    name: "Dumbbell Shrug",
    databaseCategory: "upper_body",
    subcategory: "Accessory",
    movementPattern: "pull",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 38,
    recoveryCost: 28,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "barbell-shrug"
    ],
    regressions: [
      "farmer-carry"
    ],
    alternatives: [
      "face-pull"
    ],
  },
  {
    id: "upright-row",
    name: "Upright Row",
    databaseCategory: "upper_body",
    subcategory: "Vertical Pull",
    movementPattern: "pull",
    equipment: [
      "barbell",
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "shoulders",
      "back"
    ],
    secondaryMuscles: [
      "biceps"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "high-pull"
    ],
    regressions: [
      "overhead-press"
    ],
    alternatives: [
      "face-pull"
    ],
  },
  {
    id: "high-pull",
    name: "High Pull",
    databaseCategory: "upper_body",
    subcategory: "Vertical Pull",
    movementPattern: "pull",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_upper_force"
    ],
    difficulty: 4,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "shoulders",
      "back"
    ],
    secondaryMuscles: [
      "triceps"
    ],
    contraindications: [
      "shoulder",
      "lower_back"
    ],
    progressions: [
      "power-clean"
    ],
    regressions: [
      "upright-row"
    ],
    alternatives: [
      "push-press"
    ],
  },
  {
    id: "barbell-curl",
    name: "Barbell Curl",
    databaseCategory: "upper_body",
    subcategory: "Arm",
    movementPattern: "pull",
    equipment: [
      "barbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "biceps"
    ],
    secondaryMuscles: [],
    contraindications: [
      "elbow",
      "wrist"
    ],
    progressions: [
      "ez-bar-curl"
    ],
    regressions: [
      "chin-up"
    ],
    alternatives: [
      "dumbbell-curl"
    ],
  },
  {
    id: "ez-bar-curl",
    name: "EZ-Bar Curl",
    databaseCategory: "upper_body",
    subcategory: "Arm",
    movementPattern: "pull",
    equipment: [
      "barbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "biceps"
    ],
    secondaryMuscles: [],
    contraindications: [
      "elbow",
      "wrist"
    ],
    progressions: [
      "barbell-curl"
    ],
    regressions: [
      "dumbbell-curl"
    ],
    alternatives: [
      "chin-up"
    ],
  },
  {
    id: "dumbbell-curl",
    name: "Dumbbell Curl",
    databaseCategory: "upper_body",
    subcategory: "Arm",
    movementPattern: "pull",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 1,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "biceps"
    ],
    secondaryMuscles: [],
    contraindications: [
      "elbow"
    ],
    progressions: [
      "hammer-curl"
    ],
    regressions: [
      "barbell-curl"
    ],
    alternatives: [
      "chin-up"
    ],
  },
  {
    id: "hammer-curl",
    name: "Hammer Curl",
    databaseCategory: "upper_body",
    subcategory: "Arm",
    movementPattern: "pull",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 1,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "biceps"
    ],
    secondaryMuscles: [],
    contraindications: [
      "elbow"
    ],
    progressions: [
      "dumbbell-curl"
    ],
    regressions: [
      "farmer-carry"
    ],
    alternatives: [
      "pull-up"
    ],
  },
  {
    id: "incline-dumbbell-curl",
    name: "Incline Dumbbell Curl",
    databaseCategory: "upper_body",
    subcategory: "Arm",
    movementPattern: "pull",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "biceps"
    ],
    secondaryMuscles: [],
    contraindications: [
      "shoulder",
      "elbow"
    ],
    progressions: [
      "dumbbell-curl"
    ],
    regressions: [
      "barbell-curl"
    ],
    alternatives: [
      "chin-up"
    ],
  },
  {
    id: "skull-crusher",
    name: "Skull Crusher",
    databaseCategory: "upper_body",
    subcategory: "Arm",
    movementPattern: "push",
    equipment: [
      "barbell",
      "dumbbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "triceps"
    ],
    secondaryMuscles: [
      "chest"
    ],
    contraindications: [
      "elbow"
    ],
    progressions: [
      "close-grip-bench"
    ],
    regressions: [
      "overhead-tricep-extension"
    ],
    alternatives: [
      "dips"
    ],
  },
  {
    id: "overhead-tricep-extension",
    name: "Overhead Tricep Extension",
    databaseCategory: "upper_body",
    subcategory: "Arm",
    movementPattern: "push",
    equipment: [
      "dumbbell",
      "cable"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "triceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder",
      "elbow"
    ],
    progressions: [
      "skull-crusher"
    ],
    regressions: [
      "close-grip-bench"
    ],
    alternatives: [
      "push-down"
    ],
  },
  {
    id: "tricep-pushdown",
    name: "Tricep Pushdown",
    databaseCategory: "upper_body",
    subcategory: "Arm",
    movementPattern: "push",
    equipment: [
      "cable"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 1,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "triceps"
    ],
    secondaryMuscles: [],
    contraindications: [
      "elbow"
    ],
    progressions: [
      "skull-crusher"
    ],
    regressions: [
      "close-grip-bench"
    ],
    alternatives: [
      "dips"
    ],
  },
  {
    id: "tricep-dip-machine",
    name: "Tricep Dip Machine",
    databaseCategory: "upper_body",
    subcategory: "Arm",
    movementPattern: "push",
    equipment: [
      "machine"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 38,
    recoveryCost: 28,
    primaryMuscles: [
      "triceps",
      "chest"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder",
      "elbow"
    ],
    progressions: [
      "dips"
    ],
    regressions: [
      "bench-dips"
    ],
    alternatives: [
      "close-grip-bench"
    ],
  },
  {
    id: "ring-muscle-up",
    name: "Ring Muscle-Up",
    databaseCategory: "upper_body",
    subcategory: "Vertical Pull",
    movementPattern: "pull",
    equipment: [
      "rings"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_upper_force"
    ],
    difficulty: 5,
    fatigueCost: 70,
    recoveryCost: 60,
    primaryMuscles: [
      "back",
      "chest"
    ],
    secondaryMuscles: [
      "triceps",
      "core"
    ],
    contraindications: [
      "shoulder",
      "elbow"
    ],
    progressions: [
      "muscle-up"
    ],
    regressions: [
      "weighted-pull-up"
    ],
    alternatives: [
      "ring-dips"
    ],
  },
  {
    id: "archer-push-up",
    name: "Archer Push-Up",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force"
    ],
    difficulty: 4,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "chest",
      "triceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "single-arm-push-up"
    ],
    regressions: [
      "feet-elevated-push-up"
    ],
    alternatives: [
      "ring-push-up"
    ],
  },
  {
    id: "knee-push-up",
    name: "Knee Push-Up",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Push",
    movementPattern: "push",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force"
    ],
    difficulty: 1,
    fatigueCost: 25,
    recoveryCost: 15,
    primaryMuscles: [
      "chest",
      "triceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "incline-push-up"
    ],
    regressions: [
      "wall-push-up"
    ],
    alternatives: [
      "push-up"
    ],
  },
  {
    id: "seal-row",
    name: "Seal Row",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "barbell",
      "dumbbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_upper_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "chest-supported-row"
    ],
    regressions: [
      "pendlay-row"
    ],
    alternatives: [
      "barbell-row"
    ],
  },
  {
    id: "prone-tyi",
    name: "Prone T-Y-I Raises",
    databaseCategory: "upper_body",
    subcategory: "Horizontal Pull",
    movementPattern: "pull",
    equipment: [
      "dumbbell",
      "bodyweight"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle",
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 25,
    recoveryCost: 15,
    primaryMuscles: [
      "back",
      "shoulders"
    ],
    secondaryMuscles: [],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "ytw"
    ],
    regressions: [
      "face-pull"
    ],
    alternatives: [
      "prone-y-raise"
    ],
  },
  {
    id: "cable-lateral-raise",
    name: "Cable Lateral Raise",
    databaseCategory: "upper_body",
    subcategory: "Vertical Push",
    movementPattern: "push",
    equipment: [
      "cable"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "shoulders"
    ],
    secondaryMuscles: [],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "dumbbell-lateral-raise"
    ],
    regressions: [
      "landmine-press"
    ],
    alternatives: [
      "overhead-press"
    ],
  },
  {
    id: "dumbbell-lateral-raise",
    name: "Dumbbell Lateral Raise",
    databaseCategory: "upper_body",
    subcategory: "Vertical Push",
    movementPattern: "push",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "shoulders"
    ],
    secondaryMuscles: [],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "cable-lateral-raise"
    ],
    regressions: [
      "landmine-press"
    ],
    alternatives: [
      "overhead-press"
    ],
  },
  {
    id: "jerk",
    name: "Barbell Jerk",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "push",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_upper_force"
    ],
    difficulty: 5,
    fatigueCost: 72,
    recoveryCost: 62,
    primaryMuscles: [
      "shoulders",
      "quads"
    ],
    secondaryMuscles: [
      "triceps",
      "core"
    ],
    contraindications: [
      "shoulder",
      "knee"
    ],
    progressions: [
      "push-press"
    ],
    regressions: [
      "overhead-press"
    ],
    alternatives: [
      "power-clean"
    ],
  },
  {
    id: "snatch-balance",
    name: "Snatch Balance",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "squat",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "improve_skill"
    ],
    difficulty: 5,
    fatigueCost: 70,
    recoveryCost: 60,
    primaryMuscles: [
      "quads",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder",
      "knee"
    ],
    progressions: [
      "overhead-squat"
    ],
    regressions: [
      "hang-power-clean"
    ],
    alternatives: [
      "power-snatch"
    ],
  },
  {
    id: "muscle-snatch",
    name: "Muscle Snatch",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_upper_force"
    ],
    difficulty: 4,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "shoulders",
      "back"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "snatch-balance"
    ],
    regressions: [
      "high-pull"
    ],
    alternatives: [
      "hang-clean"
    ],
  },
  {
    id: "clean-and-jerk-complex",
    name: "Clean and Jerk Complex",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 5,
    fatigueCost: 78,
    recoveryCost: 68,
    primaryMuscles: [
      "glutes",
      "shoulders"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "shoulder",
      "lower_back"
    ],
    progressions: [
      "power-clean"
    ],
    regressions: [
      "hang-clean"
    ],
    alternatives: [
      "jerk"
    ],
  },
  {
    id: "block-clean",
    name: "Block Clean",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 72,
    recoveryCost: 62,
    primaryMuscles: [
      "glutes",
      "quads"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back",
      "wrist"
    ],
    progressions: [
      "hang-clean"
    ],
    regressions: [
      "clean-pull"
    ],
    alternatives: [
      "power-clean"
    ],
  },
  {
    id: "paused-hang-clean",
    name: "Paused Hang Clean",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 74,
    recoveryCost: 64,
    primaryMuscles: [
      "glutes",
      "quads"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "hang-clean"
    ],
    regressions: [
      "hang-power-clean"
    ],
    alternatives: [
      "power-clean"
    ],
  },
  {
    id: "hang-power-clean",
    name: "Hang Power Clean",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 74,
    recoveryCost: 64,
    primaryMuscles: [
      "glutes",
      "quads"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back",
      "wrist"
    ],
    progressions: [
      "hang-clean"
    ],
    regressions: [
      "power-clean"
    ],
    alternatives: [
      "kb-clean"
    ],
  },
  {
    id: "db-snatch",
    name: "Dumbbell Snatch",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "glutes",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder",
      "lower_back"
    ],
    progressions: [
      "kb-snatch"
    ],
    regressions: [
      "hang-clean"
    ],
    alternatives: [
      "kb-clean"
    ],
  },
  {
    id: "db-clean-and-press",
    name: "Dumbbell Clean and Press",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "push",
    equipment: [
      "dumbbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_upper_force"
    ],
    difficulty: 4,
    fatigueCost: 65,
    recoveryCost: 55,
    primaryMuscles: [
      "shoulders",
      "quads"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "push-press"
    ],
    regressions: [
      "kb-clean"
    ],
    alternatives: [
      "landmine-press"
    ],
  },
  {
    id: "barbell-throw-squat",
    name: "Jump Squat",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_lower_force"
    ],
    difficulty: 4,
    fatigueCost: 62,
    recoveryCost: 52,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee",
      "lower_back"
    ],
    progressions: [
      "trap-bar-jump"
    ],
    regressions: [
      "squat-jump"
    ],
    alternatives: [
      "box-jump"
    ],
  },
  {
    id: "seated-box-jump",
    name: "Seated Box Jump",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "box",
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 52,
    recoveryCost: 42,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "box-jump"
    ],
    regressions: [
      "squat-jump"
    ],
    alternatives: [
      "countermovement-jump"
    ],
  },
  {
    id: "band-assisted-jump",
    name: "Band-Assisted Jump",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "improve_skill"
    ],
    difficulty: 3,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "approach-jump"
    ],
    regressions: [
      "squat-jump"
    ],
    alternatives: [
      "box-jump"
    ],
  },
  {
    id: "vertical-jump-test",
    name: "Vertical Jump Test",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 2,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "countermovement-jump"
    ],
    regressions: [
      "squat-jump"
    ],
    alternatives: [
      "box-jump"
    ],
  },
  {
    id: "med-ball-overhead-slam",
    name: "Med Ball Overhead Slam",
    databaseCategory: "power",
    subcategory: "Throw",
    movementPattern: "throw",
    equipment: [
      "medicine_ball"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 42,
    recoveryCost: 32,
    primaryMuscles: [
      "core",
      "shoulders"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "shoulder",
      "lower_back"
    ],
    progressions: [
      "medicine-ball-slam"
    ],
    regressions: [
      "overhead-med-ball-throw"
    ],
    alternatives: [
      "kb-swing"
    ],
  },
  {
    id: "med-ball-underhand-toss",
    name: "Med Ball Underhand Toss",
    databaseCategory: "power",
    subcategory: "Throw",
    movementPattern: "throw",
    equipment: [
      "medicine_ball"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 38,
    recoveryCost: 28,
    primaryMuscles: [
      "glutes",
      "quads"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "med-ball-scoop-toss"
    ],
    regressions: [
      "kb-swing"
    ],
    alternatives: [
      "wall-ball"
    ],
  },
  {
    id: "med-ball-granny-toss",
    name: "Med Ball Granny Toss",
    databaseCategory: "power",
    subcategory: "Throw",
    movementPattern: "throw",
    equipment: [
      "medicine_ball"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 2,
    fatigueCost: 36,
    recoveryCost: 26,
    primaryMuscles: [
      "glutes",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back",
      "shoulder"
    ],
    progressions: [
      "overhead-med-ball-throw"
    ],
    regressions: [
      "med-ball-scoop-toss"
    ],
    alternatives: [
      "wall-ball"
    ],
  },
  {
    id: "landmine-throw",
    name: "Landmine Rotational Throw",
    databaseCategory: "power",
    subcategory: "Throw",
    movementPattern: "throw",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 44,
    recoveryCost: 34,
    primaryMuscles: [
      "core",
      "glutes"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "medicine-ball-rotational-throw"
    ],
    regressions: [
      "landmine-rotation"
    ],
    alternatives: [
      "rotational-slam"
    ],
  },
  {
    id: "kb-high-pull",
    name: "Kettlebell High Pull",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "kettlebell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "glutes",
      "shoulders"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "lower_back",
      "shoulder"
    ],
    progressions: [
      "kb-clean"
    ],
    regressions: [
      "high-pull"
    ],
    alternatives: [
      "kb-swing"
    ],
  },
  {
    id: "kb-push-press",
    name: "Kettlebell Push Press",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "push",
    equipment: [
      "kettlebell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 52,
    recoveryCost: 42,
    primaryMuscles: [
      "shoulders",
      "quads"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "push-press"
    ],
    regressions: [
      "kb-clean"
    ],
    alternatives: [
      "landmine-press"
    ],
  },
  {
    id: "double-kb-clean",
    name: "Double Kettlebell Clean",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "kettlebell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 68,
    recoveryCost: 58,
    primaryMuscles: [
      "glutes",
      "quads"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "kb-clean"
    ],
    regressions: [
      "power-clean"
    ],
    alternatives: [
      "kb-goblet-clean"
    ],
  },
  {
    id: "double-kb-jerk",
    name: "Double Kettlebell Jerk",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "push",
    equipment: [
      "kettlebell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 5,
    fatigueCost: 72,
    recoveryCost: 62,
    primaryMuscles: [
      "shoulders",
      "quads"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "jerk"
    ],
    regressions: [
      "kb-push-press"
    ],
    alternatives: [
      "push-press"
    ],
  },
  {
    id: "clap-push-up",
    name: "Clap Push-Up",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "push",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_upper_force"
    ],
    difficulty: 4,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "chest",
      "triceps"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder",
      "wrist"
    ],
    progressions: [
      "plyometric-push-up"
    ],
    regressions: [
      "med-ball-chest-pass"
    ],
    alternatives: [
      "feet-elevated-push-up"
    ],
  },
  {
    id: "explosive-inverted-row",
    name: "Explosive Inverted Row",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "pull",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_upper_force"
    ],
    difficulty: 3,
    fatigueCost: 45,
    recoveryCost: 35,
    primaryMuscles: [
      "back",
      "biceps"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "pull-up"
    ],
    regressions: [
      "inverted-row"
    ],
    alternatives: [
      "med-ball-chest-pass"
    ],
  },
  {
    id: "sled-broad-jump",
    name: "Sled Broad Jump",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "sled",
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 58,
    recoveryCost: 48,
    primaryMuscles: [
      "glutes",
      "quads"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "broad-jump"
    ],
    regressions: [
      "resisted-sprint"
    ],
    alternatives: [
      "trap-bar-jump"
    ],
  },
  {
    id: "band-resisted-squat-jump",
    name: "Band-Resisted Squat Jump",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 50,
    recoveryCost: 40,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "squat-jump"
    ],
    regressions: [
      "trap-bar-jump"
    ],
    alternatives: [
      "box-jump"
    ],
  },
  {
    id: "split-jump-lunge",
    name: "Split Jump Lunge",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "walking-lunge"
    ],
    regressions: [
      "squat-jump"
    ],
    alternatives: [
      "lateral-bound"
    ],
  },
  {
    id: "jump-lunge",
    name: "Jump Lunge",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 52,
    recoveryCost: 42,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "split-jump-lunge"
    ],
    regressions: [
      "squat-jump"
    ],
    alternatives: [
      "walking-lunge"
    ],
  },
  {
    id: "medicine-ball-v-pass",
    name: "Medicine Ball V-Pass",
    databaseCategory: "power",
    subcategory: "Throw",
    movementPattern: "throw",
    equipment: [
      "medicine_ball"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power",
      "develop_upper_force"
    ],
    difficulty: 3,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "core",
      "shoulders"
    ],
    secondaryMuscles: [
      "chest"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "med-ball-chest-pass"
    ],
    regressions: [
      "wall-ball"
    ],
    alternatives: [
      "medicine-ball-slam"
    ],
  },
  {
    id: "partner-med-ball-pass",
    name: "Partner Med Ball Pass",
    databaseCategory: "power",
    subcategory: "Throw",
    movementPattern: "throw",
    equipment: [
      "medicine_ball"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "chest",
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "med-ball-chest-pass"
    ],
    regressions: [
      "wall-ball"
    ],
    alternatives: [
      "medicine-ball-slam"
    ],
  },
  {
    id: "olympic-pull-complex",
    name: "Olympic Pull Complex",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 5,
    fatigueCost: 75,
    recoveryCost: 65,
    primaryMuscles: [
      "glutes",
      "hamstrings"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "power-clean"
    ],
    regressions: [
      "clean-pull"
    ],
    alternatives: [
      "hang-clean"
    ],
  },
  {
    id: "plyo-step-up",
    name: "Plyometric Step-Up",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "box",
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "high-box-step-up"
    ],
    regressions: [
      "box-jump"
    ],
    alternatives: [
      "step-up"
    ],
  },
  {
    id: "depth-jump-to-box",
    name: "Depth Jump to Box",
    databaseCategory: "power",
    subcategory: "Plyometrics",
    movementPattern: "jump",
    equipment: [
      "box",
      "bodyweight"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 5,
    fatigueCost: 68,
    recoveryCost: 58,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "reactive-box-jump"
    ],
    regressions: [
      "depth-jump"
    ],
    alternatives: [
      "box-jump"
    ],
  },
  {
    id: "single-arm-kb-snatch",
    name: "Single-Arm KB Snatch",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "hinge",
    equipment: [
      "kettlebell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 62,
    recoveryCost: 52,
    primaryMuscles: [
      "glutes",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "kb-snatch"
    ],
    regressions: [
      "db-snatch"
    ],
    alternatives: [
      "kb-clean"
    ],
  },
  {
    id: "barbell-push-jerk",
    name: "Barbell Push Jerk",
    databaseCategory: "power",
    subcategory: "Olympic",
    movementPattern: "push",
    equipment: [
      "barbell"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 70,
    recoveryCost: 60,
    primaryMuscles: [
      "shoulders",
      "quads"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "split-jerk"
    ],
    regressions: [
      "push-press"
    ],
    alternatives: [
      "jerk"
    ],
  },
  {
    id: "countermovement-med-ball-throw",
    name: "Countermovement Med Ball Throw",
    databaseCategory: "power",
    subcategory: "Throw",
    movementPattern: "throw",
    equipment: [
      "medicine_ball"
    ],
    primaryGoal: "power",
    movementIntent: [
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 42,
    recoveryCost: 32,
    primaryMuscles: [
      "glutes",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "overhead-med-ball-throw"
    ],
    regressions: [
      "countermovement-jump"
    ],
    alternatives: [
      "med-ball-scoop-toss"
    ],
  },
  {
    id: "c-skip",
    name: "C-Skip",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "hip_flexors",
      "calves"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "hip",
      "ankle"
    ],
    progressions: [
      "b-skip"
    ],
    regressions: [
      "a-skip"
    ],
    alternatives: [
      "wicket-run"
    ],
  },
  {
    id: "high-knees",
    name: "High Knees",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_capacity"
    ],
    difficulty: 2,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "hip_flexors",
      "calves"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "a-skip"
    ],
    regressions: [
      "march-skip"
    ],
    alternatives: [
      "acceleration-sprint"
    ],
  },
  {
    id: "butt-kicks",
    name: "Butt Kicks",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "hamstrings",
      "calves"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "b-skip"
    ],
    regressions: [
      "high-knees"
    ],
    alternatives: [
      "tempo-sprint"
    ],
  },
  {
    id: "fast-leg-cycle",
    name: "Fast Leg Cycle Drill",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 25,
    recoveryCost: 15,
    primaryMuscles: [
      "hip_flexors",
      "hamstrings"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "b-skip"
    ],
    regressions: [
      "a-skip"
    ],
    alternatives: [
      "wicket-run"
    ],
  },
  {
    id: "ankling-drill",
    name: "Ankling Drill",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 1,
    fatigueCost: 18,
    recoveryCost: 8,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "pogo-hop"
    ],
    regressions: [
      "a-skip"
    ],
    alternatives: [
      "wall-drill"
    ],
  },
  {
    id: "straight-leg-bound",
    name: "Straight-Leg Bound",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 45,
    recoveryCost: 35,
    primaryMuscles: [
      "hamstrings",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "bounds"
    ],
    regressions: [
      "b-skip"
    ],
    alternatives: [
      "broad-jump"
    ],
  },
  {
    id: "straight-leg-shuffle",
    name: "Straight-Leg Shuffle",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "hamstrings",
      "calves"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "ankling-drill"
    ],
    regressions: [
      "a-skip"
    ],
    alternatives: [
      "tempo-sprint"
    ],
  },
  {
    id: "backward-run",
    name: "Backward Run",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_capacity"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "quads",
      "calves"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "deceleration-drill"
    ],
    regressions: [
      "tempo-sprint"
    ],
    alternatives: [
      "backward-sled-drag"
    ],
  },
  {
    id: "backward-sprint",
    name: "Backward Sprint",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 3,
    fatigueCost: 42,
    recoveryCost: 32,
    primaryMuscles: [
      "quads",
      "calves"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "backward-run"
    ],
    regressions: [
      "deceleration-drill"
    ],
    alternatives: [
      "braking-sprint"
    ],
  },
  {
    id: "shuffle-decel",
    name: "Shuffle Deceleration",
    databaseCategory: "speed",
    subcategory: "Change of Direction",
    movementPattern: "decelerate",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "deceleration-drill"
    ],
    regressions: [
      "reactive-shuffle"
    ],
    alternatives: [
      "90-degree-cod"
    ],
  },
  {
    id: "c-curve-sprint",
    name: "C-Curve Sprint",
    databaseCategory: "speed",
    subcategory: "Change of Direction",
    movementPattern: "change_direction",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "90-degree-cod"
    ],
    regressions: [
      "curve-sprint"
    ],
    alternatives: [
      "505-cod"
    ],
  },
  {
    id: "curve-sprint",
    name: "Curve Sprint",
    databaseCategory: "speed",
    subcategory: "Change of Direction",
    movementPattern: "change_direction",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 50,
    recoveryCost: 40,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "c-curve-sprint"
    ],
    regressions: [
      "30m-sprint"
    ],
    alternatives: [
      "max-velocity-sprint"
    ],
  },
  {
    id: "serpentine-sprint",
    name: "Serpentine Sprint",
    databaseCategory: "speed",
    subcategory: "Change of Direction",
    movementPattern: "change_direction",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 3,
    fatigueCost: 52,
    recoveryCost: 42,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "t-drill"
    ],
    regressions: [
      "pro-shuttle"
    ],
    alternatives: [
      "505-cod"
    ],
  },
  {
    id: "chase-sprint",
    name: "Chase Sprint",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "sprint",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "10m-sprint"
    ],
    regressions: [
      "acceleration-sprint"
    ],
    alternatives: [
      "reactive-sprint"
    ],
  },
  {
    id: "reactive-sprint",
    name: "Reactive Sprint",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "sprint",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 50,
    recoveryCost: 40,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "chase-sprint"
    ],
    regressions: [
      "reactive-shuffle"
    ],
    alternatives: [
      "10m-sprint"
    ],
  },
  {
    id: "whistle-sprint",
    name: "Whistle Sprint",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "sprint",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 45,
    recoveryCost: 35,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "10m-sprint"
    ],
    regressions: [
      "acceleration-sprint"
    ],
    alternatives: [
      "falling-start"
    ],
  },
  {
    id: "ladder-icky-shuffle",
    name: "Ladder Icky Shuffle",
    databaseCategory: "speed",
    subcategory: "Agility Ladder",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "calves",
      "hip_flexors"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "ladder-in-in-out-out"
    ],
    regressions: [
      "a-skip"
    ],
    alternatives: [
      "reactive-shuffle"
    ],
  },
  {
    id: "ladder-in-in-out-out",
    name: "Ladder In-In-Out-Out",
    databaseCategory: "speed",
    subcategory: "Agility Ladder",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "calves",
      "quads"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "ankle",
      "knee"
    ],
    progressions: [
      "ladder-icky-shuffle"
    ],
    regressions: [
      "ladder-lateral-quick-feet"
    ],
    alternatives: [
      "high-knees"
    ],
  },
  {
    id: "ladder-lateral-quick-feet",
    name: "Ladder Lateral Quick Feet",
    databaseCategory: "speed",
    subcategory: "Agility Ladder",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "calves",
      "quads"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "ankle",
      "knee"
    ],
    progressions: [
      "ladder-scissor"
    ],
    regressions: [
      "ladder-in-in-out-out"
    ],
    alternatives: [
      "lateral-shuffle-cod"
    ],
  },
  {
    id: "ladder-scissor",
    name: "Ladder Scissor Drill",
    databaseCategory: "speed",
    subcategory: "Agility Ladder",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "hip_flexors",
      "calves"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "ladder-lateral-quick-feet"
    ],
    regressions: [
      "a-skip"
    ],
    alternatives: [
      "high-knees"
    ],
  },
  {
    id: "ladder-single-leg",
    name: "Ladder Single-Leg Run",
    databaseCategory: "speed",
    subcategory: "Agility Ladder",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 3,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "calves",
      "hip_flexors"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "ankling-drill"
    ],
    regressions: [
      "ladder-icky-shuffle"
    ],
    alternatives: [
      "single-leg-hop"
    ],
  },
  {
    id: "overspeed-sprint",
    name: "Overspeed Sprint",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "sprint",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "hamstrings",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "flying-sprint"
    ],
    regressions: [
      "max-velocity-sprint"
    ],
    alternatives: [
      "30m-sprint"
    ],
  },
  {
    id: "wicket-acceleration",
    name: "Wicket Acceleration",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 38,
    recoveryCost: 28,
    primaryMuscles: [
      "hip_flexors",
      "quads"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "wicket-run"
    ],
    regressions: [
      "acceleration-sprint"
    ],
    alternatives: [
      "a-skip"
    ],
  },
  {
    id: "fly-in-10m",
    name: "Fly-In 10m Sprint",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "sprint",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "10m-sprint"
    ],
    regressions: [
      "flying-sprint"
    ],
    alternatives: [
      "acceleration-sprint"
    ],
  },
  {
    id: "fly-in-20m",
    name: "Fly-In 20m Sprint",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "sprint",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 55,
    recoveryCost: 45,
    primaryMuscles: [
      "hamstrings",
      "glutes"
    ],
    secondaryMuscles: [
      "quads"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "20m-sprint"
    ],
    regressions: [
      "flying-sprint"
    ],
    alternatives: [
      "30m-sprint"
    ],
  },
  {
    id: "push-up-start",
    name: "Push-Up Start Sprint",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "sprint",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 45,
    recoveryCost: 35,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "chest"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "falling-start"
    ],
    regressions: [
      "3-point-start"
    ],
    alternatives: [
      "10m-sprint"
    ],
  },
  {
    id: "rolling-start",
    name: "Rolling Start Sprint",
    databaseCategory: "speed",
    subcategory: "Sprint Drills",
    movementPattern: "sprint",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 2,
    fatigueCost: 40,
    recoveryCost: 30,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "build-up-sprint"
    ],
    regressions: [
      "acceleration-sprint"
    ],
    alternatives: [
      "20m-sprint"
    ],
  },
  {
    id: "lateral-start-sprint",
    name: "Lateral Start Sprint",
    databaseCategory: "speed",
    subcategory: "Change of Direction",
    movementPattern: "change_direction",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 48,
    recoveryCost: 38,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "lateral-shuffle-to-sprint"
    ],
    regressions: [
      "90-degree-cod"
    ],
    alternatives: [
      "pro-shuttle"
    ],
  },
  {
    id: "crossover-run",
    name: "Crossover Run",
    databaseCategory: "speed",
    subcategory: "Change of Direction",
    movementPattern: "change_direction",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill"
    ],
    difficulty: 3,
    fatigueCost: 42,
    recoveryCost: 32,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee",
      "hip"
    ],
    progressions: [
      "c-curve-sprint"
    ],
    regressions: [
      "lateral-shuffle-cod"
    ],
    alternatives: [
      "505-cod"
    ],
  },
  {
    id: "cut-and-sprint-drill",
    name: "Cut and Sprint Drill",
    databaseCategory: "speed",
    subcategory: "Change of Direction",
    movementPattern: "change_direction",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "skill",
    movementIntent: [
      "improve_skill",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 52,
    recoveryCost: 42,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "stop-and-go-sprint"
    ],
    regressions: [
      "90-degree-cod"
    ],
    alternatives: [
      "pro-shuttle"
    ],
  },
  {
    id: "hollow-rock",
    name: "Hollow Rock",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 32,
    recoveryCost: 20,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "ab-wheel-rollout"
    ],
    regressions: [
      "hollow-hold"
    ],
    alternatives: [
      "dead-bug"
    ],
  },
  {
    id: "tuck-hold",
    name: "Tuck Hold",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 25,
    recoveryCost: 15,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "hollow-hold"
    ],
    regressions: [
      "dead-bug"
    ],
    alternatives: [
      "plank"
    ],
  },
  {
    id: "incline-plank",
    name: "Incline Plank",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight",
      "box"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 15,
    recoveryCost: 8,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "plank"
    ],
    regressions: [
      "dead-bug"
    ],
    alternatives: [
      "bird-dog"
    ],
  },
  {
    id: "knee-side-plank",
    name: "Knee Side Plank",
    databaseCategory: "core",
    subcategory: "Anti-Lateral Flexion",
    movementPattern: "anti_lateral_flexion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 1,
    fatigueCost: 18,
    recoveryCost: 10,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "side-plank"
    ],
    regressions: [
      "plank"
    ],
    alternatives: [
      "dead-bug"
    ],
  },
  {
    id: "side-plank-hip-lift",
    name: "Side Plank Hip Lift",
    databaseCategory: "core",
    subcategory: "Anti-Lateral Flexion",
    movementPattern: "anti_lateral_flexion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "core",
      "glutes"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder",
      "hip"
    ],
    progressions: [
      "copenhagen-plank"
    ],
    regressions: [
      "side-plank"
    ],
    alternatives: [
      "suitcase-carry"
    ],
  },
  {
    id: "standing-rollout",
    name: "Standing Ab Wheel Rollout",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 5,
    fatigueCost: 45,
    recoveryCost: 35,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders",
      "back"
    ],
    contraindications: [
      "lower_back",
      "shoulder"
    ],
    progressions: [
      "ab-wheel-rollout"
    ],
    regressions: [
      "hollow-rock"
    ],
    alternatives: [
      "rkc-plank"
    ],
  },
  {
    id: "barbell-rollout",
    name: "Barbell Rollout",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 4,
    fatigueCost: 42,
    recoveryCost: 32,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back",
      "shoulder"
    ],
    progressions: [
      "ab-wheel-rollout"
    ],
    regressions: [
      "standing-rollout"
    ],
    alternatives: [
      "plank"
    ],
  },
  {
    id: "pallof-walkout",
    name: "Pallof Walkout",
    databaseCategory: "core",
    subcategory: "Anti-Rotation",
    movementPattern: "anti_rotate",
    equipment: [
      "cable"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "pallof-press"
    ],
    regressions: [
      "anti-rotation-hold"
    ],
    alternatives: [
      "half-kneeling-chop"
    ],
  },
  {
    id: "supine-dead-bug",
    name: "Supine Dead Bug Hold",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 18,
    recoveryCost: 10,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "dead-bug"
    ],
    regressions: [
      "bird-dog"
    ],
    alternatives: [
      "plank"
    ],
  },
  {
    id: "quadruped-rotation",
    name: "Quadruped Rotation",
    databaseCategory: "core",
    subcategory: "Rotation",
    movementPattern: "rotate",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 22,
    recoveryCost: 12,
    primaryMuscles: [
      "core",
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "half-kneeling-chop"
    ],
    regressions: [
      "bird-dog"
    ],
    alternatives: [
      "t-spine-rotation"
    ],
  },
  {
    id: "bear-hold",
    name: "Bear Hold",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders",
      "quads"
    ],
    contraindications: [
      "wrist",
      "shoulder"
    ],
    progressions: [
      "bear-crawl"
    ],
    regressions: [
      "plank"
    ],
    alternatives: [
      "dead-bug"
    ],
  },
  {
    id: "hanging-leg-raise",
    name: "Hanging Leg Raise",
    databaseCategory: "core",
    subcategory: "Flexion",
    movementPattern: "core",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 4,
    fatigueCost: 40,
    recoveryCost: 28,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "shoulder",
      "lower_back"
    ],
    progressions: [
      "toes-to-bar"
    ],
    regressions: [
      "hanging-knee-raise"
    ],
    alternatives: [
      "hollow-hold"
    ],
  },
  {
    id: "toes-to-bar",
    name: "Toes to Bar",
    databaseCategory: "core",
    subcategory: "Flexion",
    movementPattern: "core",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 5,
    fatigueCost: 48,
    recoveryCost: 35,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors",
      "back"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "hanging-leg-raise"
    ],
    regressions: [
      "hollow-rock"
    ],
    alternatives: [
      "pull-up"
    ],
  },
  {
    id: "lying-leg-raise",
    name: "Lying Leg Raise",
    databaseCategory: "core",
    subcategory: "Flexion",
    movementPattern: "core",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "hanging-knee-raise"
    ],
    regressions: [
      "dead-bug"
    ],
    alternatives: [
      "hollow-hold"
    ],
  },
  {
    id: "v-up",
    name: "V-Up",
    databaseCategory: "core",
    subcategory: "Flexion",
    movementPattern: "core",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "hollow-rock"
    ],
    regressions: [
      "lying-leg-raise"
    ],
    alternatives: [
      "hanging-leg-raise"
    ],
  },
  {
    id: "l-sit-hold",
    name: "L-Sit Hold",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "improve_skill"
    ],
    difficulty: 4,
    fatigueCost: 42,
    recoveryCost: 30,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "shoulder",
      "wrist"
    ],
    progressions: [
      "hanging-leg-raise"
    ],
    regressions: [
      "hollow-hold"
    ],
    alternatives: [
      "dragon-flag"
    ],
  },
  {
    id: "cable-crunch",
    name: "Cable Crunch",
    databaseCategory: "core",
    subcategory: "Flexion",
    movementPattern: "core",
    equipment: [
      "cable"
    ],
    primaryGoal: "hypertrophy",
    movementIntent: [
      "build_muscle"
    ],
    difficulty: 2,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "weighted-sit-up"
    ],
    regressions: [
      "dead-bug"
    ],
    alternatives: [
      "hollow-hold"
    ],
  },
  {
    id: "weighted-sit-up",
    name: "Weighted Sit-Up",
    databaseCategory: "core",
    subcategory: "Flexion",
    movementPattern: "core",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "build_muscle"
    ],
    difficulty: 3,
    fatigueCost: 38,
    recoveryCost: 28,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "cable-crunch"
    ],
    regressions: [
      "decline-sit-up"
    ],
    alternatives: [
      "hollow-hold"
    ],
  },
  {
    id: "decline-sit-up",
    name: "Decline Sit-Up",
    databaseCategory: "core",
    subcategory: "Flexion",
    movementPattern: "core",
    equipment: [
      "bodyweight",
      "box"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "weighted-sit-up"
    ],
    regressions: [
      "v-up"
    ],
    alternatives: [
      "hollow-hold"
    ],
  },
  {
    id: "russian-twist",
    name: "Russian Twist",
    databaseCategory: "core",
    subcategory: "Rotation",
    movementPattern: "rotate",
    equipment: [
      "medicine_ball",
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "landmine-rotation"
    ],
    regressions: [
      "half-kneeling-chop"
    ],
    alternatives: [
      "pallof-press"
    ],
  },
  {
    id: "landmine-anti-rotation",
    name: "Landmine Anti-Rotation",
    databaseCategory: "core",
    subcategory: "Anti-Rotation",
    movementPattern: "anti_rotate",
    equipment: [
      "barbell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "pallof-press"
    ],
    regressions: [
      "landmine-rotation"
    ],
    alternatives: [
      "anti-rotation-hold"
    ],
  },
  {
    id: "half-kneeling-pallof",
    name: "Half-Kneeling Pallof Press",
    databaseCategory: "core",
    subcategory: "Anti-Rotation",
    movementPattern: "anti_rotate",
    equipment: [
      "cable"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 26,
    recoveryCost: 16,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "pallof-press"
    ],
    regressions: [
      "band-pallof-press"
    ],
    alternatives: [
      "half-kneeling-chop"
    ],
  },
  {
    id: "suitcase-hold",
    name: "Suitcase Hold",
    databaseCategory: "core",
    subcategory: "Anti-Lateral Flexion",
    movementPattern: "anti_lateral_flexion",
    equipment: [
      "dumbbell",
      "kettlebell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "suitcase-carry"
    ],
    regressions: [
      "side-plank"
    ],
    alternatives: [
      "pallof-press"
    ],
  },
  {
    id: "plank-shoulder-tap",
    name: "Plank Shoulder Tap",
    databaseCategory: "core",
    subcategory: "Anti-Rotation",
    movementPattern: "anti_rotate",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back",
      "wrist"
    ],
    progressions: [
      "plank-to-push-up"
    ],
    regressions: [
      "plank"
    ],
    alternatives: [
      "bear-crawl"
    ],
  },
  {
    id: "plank-to-push-up",
    name: "Plank to Push-Up",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "develop_upper_force"
    ],
    difficulty: 3,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "core",
      "chest"
    ],
    secondaryMuscles: [
      "triceps"
    ],
    contraindications: [
      "wrist",
      "shoulder"
    ],
    progressions: [
      "plank-shoulder-tap"
    ],
    regressions: [
      "plank"
    ],
    alternatives: [
      "push-up"
    ],
  },
  {
    id: "mountain-climber",
    name: "Mountain Climber",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "core",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 35,
    recoveryCost: 25,
    primaryMuscles: [
      "core",
      "hip_flexors"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "bear-crawl"
    ],
    regressions: [
      "plank"
    ],
    alternatives: [
      "dead-bug"
    ],
  },
  {
    id: "dead-bug-hold",
    name: "Dead Bug Hold",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force",
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 15,
    recoveryCost: 8,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "dead-bug"
    ],
    regressions: [
      "supine-dead-bug"
    ],
    alternatives: [
      "bird-dog"
    ],
  },
  {
    id: "reverse-crunch",
    name: "Reverse Crunch",
    databaseCategory: "core",
    subcategory: "Flexion",
    movementPattern: "core",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "lying-leg-raise"
    ],
    regressions: [
      "hanging-knee-raise"
    ],
    alternatives: [
      "dead-bug"
    ],
  },
  {
    id: "suitcase-march",
    name: "Suitcase March",
    databaseCategory: "core",
    subcategory: "Anti-Lateral Flexion",
    movementPattern: "anti_lateral_flexion",
    equipment: [
      "dumbbell",
      "kettlebell"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 2,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "suitcase-carry"
    ],
    regressions: [
      "suitcase-hold"
    ],
    alternatives: [
      "farmer-carry"
    ],
  },
  {
    id: "overhead-walkout-plank",
    name: "Overhead Walkout to Plank",
    databaseCategory: "core",
    subcategory: "Anti-Extension",
    movementPattern: "anti_extension",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "strength",
    movementIntent: [
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back",
      "shoulder"
    ],
    progressions: [
      "walkout-plank"
    ],
    regressions: [
      "inchworm"
    ],
    alternatives: [
      "plank"
    ],
  },
  {
    id: "echo-bike-interval",
    name: "Echo Bike Interval",
    databaseCategory: "conditioning",
    subcategory: "Cycling",
    movementPattern: "locomotion",
    equipment: [
      "bike"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 68,
    recoveryCost: 52,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "assault-bike-interval"
    ],
    regressions: [
      "bike-interval"
    ],
    alternatives: [
      "sprint-interval-30-30"
    ],
  },
  {
    id: "echo-bike-zone2",
    name: "Echo Bike Zone 2",
    databaseCategory: "conditioning",
    subcategory: "Cycling",
    movementPattern: "locomotion",
    equipment: [
      "bike"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 32,
    recoveryCost: 22,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "assault-bike-zone2"
    ],
    regressions: [
      "bike-zone2"
    ],
    alternatives: [
      "zone2-run"
    ],
  },
  {
    id: "air-bike-tabata",
    name: "Air Bike Tabata",
    databaseCategory: "conditioning",
    subcategory: "Cycling",
    movementPattern: "locomotion",
    equipment: [
      "bike"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 5,
    fatigueCost: 78,
    recoveryCost: 60,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "assault-bike-interval"
    ],
    regressions: [
      "sprint-interval-20s"
    ],
    alternatives: [
      "echo-bike-interval"
    ],
  },
  {
    id: "row-500m-repeat",
    name: "500m Row Repeats",
    databaseCategory: "conditioning",
    subcategory: "Rowing",
    movementPattern: "locomotion",
    equipment: [
      "machine"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 70,
    recoveryCost: 55,
    primaryMuscles: [
      "back",
      "quads"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "rower-interval"
    ],
    regressions: [
      "run-400m-repeat"
    ],
    alternatives: [
      "row-1000m-repeat"
    ],
  },
  {
    id: "row-1000m-repeat",
    name: "1000m Row Repeats",
    databaseCategory: "conditioning",
    subcategory: "Rowing",
    movementPattern: "locomotion",
    equipment: [
      "machine"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 4,
    fatigueCost: 72,
    recoveryCost: 55,
    primaryMuscles: [
      "back",
      "quads"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "row-500m-repeat"
    ],
    regressions: [
      "run-800m-tempo"
    ],
    alternatives: [
      "rower-interval"
    ],
  },
  {
    id: "row-2k-test",
    name: "2k Row Test",
    databaseCategory: "conditioning",
    subcategory: "Rowing",
    movementPattern: "locomotion",
    equipment: [
      "machine"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 4,
    fatigueCost: 75,
    recoveryCost: 58,
    primaryMuscles: [
      "back",
      "quads"
    ],
    secondaryMuscles: [
      "glutes",
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "row-1000m-repeat"
    ],
    regressions: [
      "rower-interval"
    ],
    alternatives: [
      "run-800m-tempo"
    ],
  },
  {
    id: "ski-erg-500m",
    name: "500m Ski Erg Repeats",
    databaseCategory: "conditioning",
    subcategory: "Ski Erg",
    movementPattern: "locomotion",
    equipment: [
      "ski_erg"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 68,
    recoveryCost: 52,
    primaryMuscles: [
      "back",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder",
      "lower_back"
    ],
    progressions: [
      "ski-erg-interval"
    ],
    regressions: [
      "row-500m-repeat"
    ],
    alternatives: [
      "rower-interval"
    ],
  },
  {
    id: "swim-intervals",
    name: "Swim Intervals",
    databaseCategory: "conditioning",
    subcategory: "Swimming",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "restore_recovery"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 42,
    primaryMuscles: [
      "back",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "swim-erg-zone2"
    ],
    regressions: [
      "rower-interval"
    ],
    alternatives: [
      "zone2-run"
    ],
  },
  {
    id: "jump-rope-zone2",
    name: "Jump Rope Zone 2",
    databaseCategory: "conditioning",
    subcategory: "Jump Rope",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 28,
    recoveryCost: 18,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "zone2-run"
    ],
    regressions: [
      "incline-walk-zone2"
    ],
    alternatives: [
      "assault-bike-zone2"
    ],
  },
  {
    id: "jump-rope-double-unders",
    name: "Jump Rope Double Unders",
    databaseCategory: "conditioning",
    subcategory: "Jump Rope",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 55,
    recoveryCost: 42,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "ankle",
      "wrist"
    ],
    progressions: [
      "jump-rope-zone2"
    ],
    regressions: [
      "sprint-interval-30-30"
    ],
    alternatives: [
      "pogo-hop"
    ],
  },
  {
    id: "burpee-conditioning",
    name: "Burpee Conditioning",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 72,
    recoveryCost: 55,
    primaryMuscles: [
      "quads",
      "chest"
    ],
    secondaryMuscles: [
      "core",
      "shoulders"
    ],
    contraindications: [
      "knee",
      "wrist"
    ],
    progressions: [
      "devil-press"
    ],
    regressions: [
      "mixed-modal-conditioning"
    ],
    alternatives: [
      "assault-bike-interval"
    ],
  },
  {
    id: "devil-press",
    name: "Devil Press",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "push",
    equipment: [
      "dumbbell",
      "kettlebell"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 70,
    recoveryCost: 52,
    primaryMuscles: [
      "shoulders",
      "quads"
    ],
    secondaryMuscles: [
      "core",
      "glutes"
    ],
    contraindications: [
      "lower_back",
      "shoulder"
    ],
    progressions: [
      "burpee-conditioning"
    ],
    regressions: [
      "thruster-conditioning"
    ],
    alternatives: [
      "wall-ball"
    ],
  },
  {
    id: "thruster-conditioning",
    name: "Thruster Conditioning",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "squat",
    equipment: [
      "barbell",
      "dumbbell"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 68,
    recoveryCost: 50,
    primaryMuscles: [
      "quads",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "knee",
      "shoulder"
    ],
    progressions: [
      "wall-ball"
    ],
    regressions: [
      "devil-press"
    ],
    alternatives: [
      "front-squat"
    ],
  },
  {
    id: "kettlebell-complex-conditioning",
    name: "Kettlebell Complex",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "hinge",
    equipment: [
      "kettlebell"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 65,
    recoveryCost: 48,
    primaryMuscles: [
      "glutes",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "kb-swing"
    ],
    regressions: [
      "mixed-modal-conditioning"
    ],
    alternatives: [
      "barbell-complex-conditioning"
    ],
  },
  {
    id: "barbell-complex-conditioning",
    name: "Barbell Complex",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "hinge",
    equipment: [
      "barbell"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 5,
    fatigueCost: 75,
    recoveryCost: 58,
    primaryMuscles: [
      "glutes",
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "power-clean"
    ],
    regressions: [
      "kettlebell-complex-conditioning"
    ],
    alternatives: [
      "mixed-modal-conditioning"
    ],
  },
  {
    id: "battle-rope-waves",
    name: "Battle Rope Waves",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 3,
    fatigueCost: 58,
    recoveryCost: 42,
    primaryMuscles: [
      "shoulders",
      "core"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "battle-rope-alternating"
    ],
    regressions: [
      "assault-bike-interval"
    ],
    alternatives: [
      "ski-erg-interval"
    ],
  },
  {
    id: "battle-rope-alternating",
    name: "Battle Rope Alternating Waves",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 40,
    primaryMuscles: [
      "shoulders",
      "core"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "battle-rope-waves"
    ],
    regressions: [
      "rower-interval"
    ],
    alternatives: [
      "medicine-ball-slam"
    ],
  },
  {
    id: "sled-drag-conditioning",
    name: "Sled Drag Conditioning",
    databaseCategory: "conditioning",
    subcategory: "Sled",
    movementPattern: "locomotion",
    equipment: [
      "sled"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 40,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee",
      "lower_back"
    ],
    progressions: [
      "forward-sled-drag"
    ],
    regressions: [
      "sled-push-conditioning"
    ],
    alternatives: [
      "prowler-push"
    ],
  },
  {
    id: "tire-flip",
    name: "Tire Flip",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "hinge",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_lower_force"
    ],
    difficulty: 4,
    fatigueCost: 70,
    recoveryCost: 52,
    primaryMuscles: [
      "glutes",
      "quads"
    ],
    secondaryMuscles: [
      "back",
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "prowler-push"
    ],
    regressions: [
      "sandbag-clean"
    ],
    alternatives: [
      "trap-bar-deadlift"
    ],
  },
  {
    id: "sandbag-carry-conditioning",
    name: "Sandbag Carry Conditioning",
    databaseCategory: "conditioning",
    subcategory: "Carry",
    movementPattern: "carry",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_lower_force"
    ],
    difficulty: 3,
    fatigueCost: 58,
    recoveryCost: 42,
    primaryMuscles: [
      "core",
      "back"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "sandbag-carry"
    ],
    regressions: [
      "circuit-farmer-walk"
    ],
    alternatives: [
      "prowler-push"
    ],
  },
  {
    id: "ruck-march",
    name: "Ruck March",
    databaseCategory: "conditioning",
    subcategory: "Locomotion",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 3,
    fatigueCost: 50,
    recoveryCost: 38,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "back",
      "core"
    ],
    contraindications: [
      "knee",
      "lower_back"
    ],
    progressions: [
      "incline-walk-zone2"
    ],
    regressions: [
      "zone2-run"
    ],
    alternatives: [
      "farmer-carry"
    ],
  },
  {
    id: "incline-run-zone2",
    name: "Incline Run Zone 2",
    databaseCategory: "conditioning",
    subcategory: "Running",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 3,
    fatigueCost: 45,
    recoveryCost: 32,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "zone2-run"
    ],
    regressions: [
      "tempo-run"
    ],
    alternatives: [
      "hill-sprint-interval"
    ],
  },
  {
    id: "track-200m-repeat",
    name: "200m Track Repeats",
    databaseCategory: "conditioning",
    subcategory: "Running",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 68,
    recoveryCost: 52,
    primaryMuscles: [
      "quads",
      "hamstrings"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "run-400m-repeat"
    ],
    regressions: [
      "sprint-interval-30-30"
    ],
    alternatives: [
      "tempo-run"
    ],
  },
  {
    id: "track-mile-repeats",
    name: "Mile Repeats",
    databaseCategory: "conditioning",
    subcategory: "Running",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 4,
    fatigueCost: 72,
    recoveryCost: 55,
    primaryMuscles: [
      "quads",
      "hamstrings"
    ],
    secondaryMuscles: [
      "glutes",
      "calves"
    ],
    contraindications: [
      "knee",
      "ankle"
    ],
    progressions: [
      "run-800m-tempo"
    ],
    regressions: [
      "tempo-run"
    ],
    alternatives: [
      "zone2-run"
    ],
  },
  {
    id: "pool-recovery-swim",
    name: "Pool Recovery Swim",
    databaseCategory: "conditioning",
    subcategory: "Swimming",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "restore_recovery",
      "develop_capacity"
    ],
    difficulty: 1,
    fatigueCost: 22,
    recoveryCost: 12,
    primaryMuscles: [
      "back",
      "shoulders"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "swim-erg-zone2"
    ],
    regressions: [
      "zone2-run"
    ],
    alternatives: [
      "nasal-breathing-walk"
    ],
  },
  {
    id: "aqua-jog",
    name: "Aqua Jog",
    databaseCategory: "conditioning",
    subcategory: "Swimming",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "restore_recovery",
      "develop_capacity"
    ],
    difficulty: 2,
    fatigueCost: 30,
    recoveryCost: 18,
    primaryMuscles: [
      "quads",
      "hip_flexors"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "pool-recovery-swim"
    ],
    regressions: [
      "zone2-run"
    ],
    alternatives: [
      "incline-walk-zone2"
    ],
  },
  {
    id: "versa-climber-interval",
    name: "VersaClimber Interval",
    databaseCategory: "conditioning",
    subcategory: "Climbing",
    movementPattern: "locomotion",
    equipment: [
      "machine"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 72,
    recoveryCost: 55,
    primaryMuscles: [
      "quads",
      "back"
    ],
    secondaryMuscles: [
      "shoulders",
      "core"
    ],
    contraindications: [
      "knee",
      "shoulder"
    ],
    progressions: [
      "rower-interval"
    ],
    regressions: [
      "assault-bike-interval"
    ],
    alternatives: [
      "ski-erg-interval"
    ],
  },
  {
    id: "versa-climber-zone2",
    name: "VersaClimber Zone 2",
    databaseCategory: "conditioning",
    subcategory: "Climbing",
    movementPattern: "locomotion",
    equipment: [
      "machine"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 3,
    fatigueCost: 45,
    recoveryCost: 32,
    primaryMuscles: [
      "quads",
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "versa-climber-interval"
    ],
    regressions: [
      "rower-zone2"
    ],
    alternatives: [
      "incline-walk-zone2"
    ],
  },
  {
    id: "cross-trainer-interval",
    name: "Cross Trainer Interval",
    databaseCategory: "conditioning",
    subcategory: "Cycling",
    movementPattern: "locomotion",
    equipment: [
      "machine"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 3,
    fatigueCost: 55,
    recoveryCost: 40,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "bike-interval"
    ],
    regressions: [
      "assault-bike-interval"
    ],
    alternatives: [
      "rower-interval"
    ],
  },
  {
    id: "cross-trainer-zone2",
    name: "Cross Trainer Zone 2",
    databaseCategory: "conditioning",
    subcategory: "Cycling",
    movementPattern: "locomotion",
    equipment: [
      "machine"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 30,
    recoveryCost: 20,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "bike-zone2"
    ],
    regressions: [
      "incline-walk-zone2"
    ],
    alternatives: [
      "zone2-run"
    ],
  },
  {
    id: "stairmaster-interval",
    name: "Stairmaster Interval",
    databaseCategory: "conditioning",
    subcategory: "Locomotion",
    movementPattern: "locomotion",
    equipment: [
      "machine"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 4,
    fatigueCost: 65,
    recoveryCost: 48,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "incline-run-zone2"
    ],
    regressions: [
      "hill-sprint-interval"
    ],
    alternatives: [
      "assault-bike-interval"
    ],
  },
  {
    id: "stairmaster-zone2",
    name: "Stairmaster Zone 2",
    databaseCategory: "conditioning",
    subcategory: "Locomotion",
    movementPattern: "locomotion",
    equipment: [
      "machine"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 2,
    fatigueCost: 38,
    recoveryCost: 28,
    primaryMuscles: [
      "quads",
      "glutes"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "incline-walk-zone2"
    ],
    regressions: [
      "incline-run-zone2"
    ],
    alternatives: [
      "zone2-run"
    ],
  },
  {
    id: "hyrox-simulation",
    name: "Hyrox Simulation",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight",
      "sled"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity",
      "develop_power"
    ],
    difficulty: 5,
    fatigueCost: 80,
    recoveryCost: 62,
    primaryMuscles: [
      "quads",
      "core"
    ],
    secondaryMuscles: [
      "glutes",
      "shoulders"
    ],
    contraindications: [
      "knee",
      "lower_back"
    ],
    progressions: [
      "mixed-modal-conditioning"
    ],
    regressions: [
      "prowler-push"
    ],
    alternatives: [
      "burpee-conditioning"
    ],
  },
  {
    id: "erg-ladder",
    name: "Erg Ladder",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "locomotion",
    equipment: [
      "machine",
      "bike",
      "ski_erg"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 4,
    fatigueCost: 70,
    recoveryCost: 52,
    primaryMuscles: [
      "back",
      "quads"
    ],
    secondaryMuscles: [
      "shoulders",
      "glutes"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "mixed-modal-conditioning"
    ],
    regressions: [
      "rower-interval"
    ],
    alternatives: [
      "assault-bike-interval"
    ],
  },
  {
    id: "monostructural-triplet",
    name: "Monostructural Triplet",
    databaseCategory: "conditioning",
    subcategory: "Mixed Modal",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight",
      "bike"
    ],
    primaryGoal: "conditioning",
    movementIntent: [
      "develop_capacity"
    ],
    difficulty: 4,
    fatigueCost: 68,
    recoveryCost: 50,
    primaryMuscles: [
      "quads",
      "back"
    ],
    secondaryMuscles: [
      "shoulders",
      "core"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "erg-ladder"
    ],
    regressions: [
      "hyrox-simulation"
    ],
    alternatives: [
      "mixed-modal-conditioning"
    ],
  },
  {
    id: "foam-roll-rectus-femoris",
    name: "Foam Roll Rectus Femoris",
    databaseCategory: "recovery",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 3,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [],
    contraindications: [
      "knee"
    ],
    progressions: [
      "foam-roll-quads"
    ],
    regressions: [
      "lacrosse-ball-quad"
    ],
    alternatives: [
      "leg-extension"
    ],
  },
  {
    id: "lacrosse-ball-quad",
    name: "Lacrosse Ball Quad Release",
    databaseCategory: "recovery",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [],
    contraindications: [
      "knee"
    ],
    progressions: [
      "foam-roll-rectus-femoris"
    ],
    regressions: [
      "foam-roll-quads"
    ],
    alternatives: [
      "spanish-squat"
    ],
  },
  {
    id: "lacrosse-ball-hamstring",
    name: "Lacrosse Ball Hamstring Release",
    databaseCategory: "recovery",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "hamstrings"
    ],
    secondaryMuscles: [],
    contraindications: [],
    progressions: [
      "foam-roll-hamstrings"
    ],
    regressions: [
      "jefferson-curl"
    ],
    alternatives: [
      "romanian-deadlift"
    ],
  },
  {
    id: "figure-four-stretch",
    name: "Figure-Four Stretch",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 6,
    recoveryCost: 2,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "hip",
      "knee"
    ],
    progressions: [
      "pigeon-pose-loaded"
    ],
    regressions: [
      "seated-90-90"
    ],
    alternatives: [
      "90-90-hip-switch"
    ],
  },
  {
    id: "lat-stretch-wall",
    name: "Lat Stretch at Wall",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 6,
    recoveryCost: 2,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "foam-roll-lats"
    ],
    regressions: [
      "shoulder-cars"
    ],
    alternatives: [
      "worlds-greatest-stretch"
    ],
  },
  {
    id: "calf-stretch-wall",
    name: "Calf Stretch at Wall",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "wall-calf-stretch"
    ],
    regressions: [
      "foam-roll-calves"
    ],
    alternatives: [
      "ankle-mobility-wall"
    ],
  },
  {
    id: "side-lying-hip-abduction",
    name: "Side-Lying Hip Abduction",
    databaseCategory: "recovery",
    subcategory: "Activation",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "improve_mobility",
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "hip"
    ],
    progressions: [
      "miniband-clamshell"
    ],
    regressions: [
      "monster-walk"
    ],
    alternatives: [
      "hip-abduction-machine"
    ],
  },
  {
    id: "standing-quad-stretch",
    name: "Standing Quad Stretch",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "couch-stretch"
    ],
    regressions: [
      "prone-quad-stretch"
    ],
    alternatives: [
      "half-kneeling-hip-flexor"
    ],
  },
  {
    id: "standing-hamstring-stretch",
    name: "Standing Hamstring Stretch",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "hamstrings"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "jefferson-curl"
    ],
    regressions: [
      "toe-touch-progression"
    ],
    alternatives: [
      "squat-to-stand"
    ],
  },
  {
    id: "doorway-chest-stretch",
    name: "Doorway Chest Stretch",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "chest"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "lat-stretch-wall"
    ],
    regressions: [
      "band-pull-apart"
    ],
    alternatives: [
      "wall-slide"
    ],
  },
  {
    id: "sleeper-stretch",
    name: "Sleeper Stretch",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "shoulders"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "rotator-cuff-internal-rotation"
    ],
    regressions: [
      "shoulder-cars"
    ],
    alternatives: [
      "band-external-rotation"
    ],
  },
  {
    id: "chin-tuck",
    name: "Chin Tuck",
    databaseCategory: "recovery",
    subcategory: "Mobility",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 4,
    recoveryCost: 2,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "neck-iso-flexion"
    ],
    regressions: [
      "cat-cow"
    ],
    alternatives: [
      "wall-slide"
    ],
  },
  {
    id: "cat-cow",
    name: "Cat-Cow",
    databaseCategory: "recovery",
    subcategory: "Mobility",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "cat-cow-flow"
    ],
    regressions: [
      "quadruped-rock-back"
    ],
    alternatives: [
      "bird-dog"
    ],
  },
  {
    id: "childs-pose",
    name: "Child's Pose",
    databaseCategory: "recovery",
    subcategory: "Mobility",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 4,
    recoveryCost: 2,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "childs-pose-rock"
    ],
    regressions: [
      "quadruped-rock-back"
    ],
    alternatives: [
      "frog-stretch"
    ],
  },
  {
    id: "legs-up-wall",
    name: "Legs Up the Wall",
    databaseCategory: "recovery",
    subcategory: "Recovery",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 3,
    recoveryCost: 1,
    primaryMuscles: [
      "hip_flexors"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [],
    progressions: [
      "parasympathetic-breathing"
    ],
    regressions: [
      "diaphragmatic-breathing"
    ],
    alternatives: [
      "nasal-breathing-walk"
    ],
  },
  {
    id: "parasympathetic-breathing",
    name: "Parasympathetic Breathing",
    databaseCategory: "recovery",
    subcategory: "Breathing",
    movementPattern: "breathe",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 3,
    recoveryCost: 1,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [],
    contraindications: [],
    progressions: [
      "box-breathing"
    ],
    regressions: [
      "legs-up-wall"
    ],
    alternatives: [
      "diaphragmatic-breathing"
    ],
  },
  {
    id: "box-breathing-recovery",
    name: "Box Breathing Recovery",
    databaseCategory: "recovery",
    subcategory: "Breathing",
    movementPattern: "breathe",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 3,
    recoveryCost: 1,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [],
    contraindications: [],
    progressions: [
      "parasympathetic-breathing"
    ],
    regressions: [
      "diaphragmatic-breathing"
    ],
    alternatives: [
      "supine-breathing-hold"
    ],
  },
  {
    id: "foam-roll-it-band",
    name: "Foam Roll IT Band",
    databaseCategory: "recovery",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "knee",
      "hip"
    ],
    progressions: [
      "foam-roll-quads"
    ],
    regressions: [
      "lacrosse-ball-quad"
    ],
    alternatives: [
      "lateral-lunge"
    ],
  },
  {
    id: "lacrosse-ball-pec",
    name: "Lacrosse Ball Pec Release",
    databaseCategory: "recovery",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "chest"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "doorway-chest-stretch"
    ],
    regressions: [
      "foam-roll-lats"
    ],
    alternatives: [
      "band-pull-apart"
    ],
  },
  {
    id: "lacrosse-ball-rhomboid",
    name: "Lacrosse Ball Rhomboid Release",
    databaseCategory: "recovery",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "foam-roll-lats"
    ],
    regressions: [
      "lat-stretch-wall"
    ],
    alternatives: [
      "face-pull"
    ],
  },
  {
    id: "soft-tissue-neck",
    name: "Soft Tissue Neck Release",
    databaseCategory: "recovery",
    subcategory: "Foam Roll",
    movementPattern: "mobility",
    equipment: [
      "none"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "core"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "chin-tuck"
    ],
    regressions: [
      "neck-iso-flexion"
    ],
    alternatives: [
      "cat-cow"
    ],
  },
  {
    id: "gentle-yoga-flow",
    name: "Gentle Yoga Flow",
    databaseCategory: "recovery",
    subcategory: "Mobility Flow",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "hip_flexors",
      "back"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "hip",
      "lower_back"
    ],
    progressions: [
      "mobility-flow-lower"
    ],
    regressions: [
      "worlds-greatest-stretch"
    ],
    alternatives: [
      "cat-cow-flow"
    ],
  },
  {
    id: "mobility-flow-lower",
    name: "Lower Body Mobility Flow",
    databaseCategory: "recovery",
    subcategory: "Mobility Flow",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 12,
    recoveryCost: 6,
    primaryMuscles: [
      "hip_flexors",
      "glutes"
    ],
    secondaryMuscles: [
      "hamstrings"
    ],
    contraindications: [
      "hip",
      "knee"
    ],
    progressions: [
      "worlds-greatest-stretch"
    ],
    regressions: [
      "90-90-hip-switch"
    ],
    alternatives: [
      "deep-squat-hold"
    ],
  },
  {
    id: "mobility-flow-upper",
    name: "Upper Body Mobility Flow",
    databaseCategory: "recovery",
    subcategory: "Mobility Flow",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "shoulders",
      "back"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "upper-body-prep"
    ],
    regressions: [
      "shoulder-cars"
    ],
    alternatives: [
      "t-spine-rotation"
    ],
  },
  {
    id: "band-assisted-stretch-hip",
    name: "Band-Assisted Hip Stretch",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "hip_flexors",
      "glutes"
    ],
    secondaryMuscles: [],
    contraindications: [
      "hip"
    ],
    progressions: [
      "banded-hip-distraction"
    ],
    regressions: [
      "couch-stretch"
    ],
    alternatives: [
      "half-kneeling-hip-flexor"
    ],
  },
  {
    id: "band-assisted-stretch-ham",
    name: "Band-Assisted Hamstring Stretch",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "hamstrings"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "standing-hamstring-stretch"
    ],
    regressions: [
      "jefferson-curl"
    ],
    alternatives: [
      "passive-to-active-hip"
    ],
  },
  {
    id: "prone-quad-stretch",
    name: "Prone Quad Stretch",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 2,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "standing-quad-stretch"
    ],
    regressions: [
      "couch-stretch"
    ],
    alternatives: [
      "half-kneeling-hip-flexor"
    ],
  },
  {
    id: "wall-calf-stretch",
    name: "Wall Calf Stretch",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [],
    contraindications: [
      "ankle"
    ],
    progressions: [
      "calf-stretch-wall"
    ],
    regressions: [
      "ankle-mobility-wall"
    ],
    alternatives: [
      "achilles-isometric"
    ],
  },
  {
    id: "thread-the-needle",
    name: "Thread the Needle",
    databaseCategory: "recovery",
    subcategory: "Mobility",
    movementPattern: "rotate",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 1,
    fatigueCost: 6,
    recoveryCost: 2,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "shoulders"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "open-book-stretch"
    ],
    regressions: [
      "t-spine-rotation"
    ],
    alternatives: [
      "cat-cow"
    ],
  },
  {
    id: "pillow-pigeon",
    name: "Pillow-Supported Pigeon",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "glutes"
    ],
    secondaryMuscles: [
      "hip_flexors"
    ],
    contraindications: [
      "hip",
      "knee"
    ],
    progressions: [
      "figure-four-stretch"
    ],
    regressions: [
      "pigeon-pose-loaded"
    ],
    alternatives: [
      "seated-90-90"
    ],
  },
  {
    id: "supine-twist",
    name: "Supine Spinal Twist",
    databaseCategory: "recovery",
    subcategory: "Mobility",
    movementPattern: "rotate",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "thread-the-needle"
    ],
    regressions: [
      "open-book-stretch"
    ],
    alternatives: [
      "cat-cow"
    ],
  },
  {
    id: "recovery-walk",
    name: "Recovery Walk",
    databaseCategory: "recovery",
    subcategory: "Locomotion",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "develop_capacity"
    ],
    difficulty: 1,
    fatigueCost: 8,
    recoveryCost: 4,
    primaryMuscles: [
      "calves"
    ],
    secondaryMuscles: [
      "glutes"
    ],
    contraindications: [],
    progressions: [
      "nasal-breathing-walk"
    ],
    regressions: [
      "zone2-run"
    ],
    alternatives: [
      "incline-walk-zone2"
    ],
  },
  {
    id: "easy-spin-recovery",
    name: "Easy Spin Recovery",
    databaseCategory: "recovery",
    subcategory: "Cycling",
    movementPattern: "locomotion",
    equipment: [
      "bike"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 15,
    recoveryCost: 8,
    primaryMuscles: [
      "quads"
    ],
    secondaryMuscles: [
      "calves"
    ],
    contraindications: [
      "knee"
    ],
    progressions: [
      "bike-zone2"
    ],
    regressions: [
      "assault-bike-zone2"
    ],
    alternatives: [
      "recovery-walk"
    ],
  },
  {
    id: "pool-float-recovery",
    name: "Pool Float Recovery",
    databaseCategory: "recovery",
    subcategory: "Swimming",
    movementPattern: "locomotion",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery"
    ],
    difficulty: 1,
    fatigueCost: 5,
    recoveryCost: 2,
    primaryMuscles: [
      "back"
    ],
    secondaryMuscles: [
      "core"
    ],
    contraindications: [
      "shoulder"
    ],
    progressions: [
      "pool-recovery-swim"
    ],
    regressions: [
      "aqua-jog"
    ],
    alternatives: [
      "legs-up-wall"
    ],
  },
  {
    id: "toe-touch-progression",
    name: "Toe Touch Progression",
    databaseCategory: "recovery",
    subcategory: "Stretch",
    movementPattern: "mobility",
    equipment: [
      "bodyweight"
    ],
    primaryGoal: "mobility",
    movementIntent: [
      "restore_recovery",
      "improve_mobility"
    ],
    difficulty: 2,
    fatigueCost: 10,
    recoveryCost: 5,
    primaryMuscles: [
      "hamstrings"
    ],
    secondaryMuscles: [
      "back"
    ],
    contraindications: [
      "lower_back"
    ],
    progressions: [
      "jefferson-curl"
    ],
    regressions: [
      "squat-to-stand"
    ],
    alternatives: [
      "standing-hamstring-stretch"
    ],
  },
];
