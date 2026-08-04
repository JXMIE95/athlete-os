import type { MasterExercise } from "../../../../types/masterExercise";

export const cableRow: MasterExercise = {
  "version": 1,
  "id": "cable-row",
  "slug": "cable-row",
  "name": "Seated Cable Row",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Pull",
  "category": "strength",
  "equipment": [
    "cable"
  ],
  "primaryGoal": "strength",
  "movementPattern": "pull",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "stability"
  ],
  "transferScore": 72,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "back",
    "biceps"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 55,
  "recoveryCost": 47,
  "difficulty": 3,
  "blueprints": [
    "athletic-foundation",
    "strength",
    "hypertrophy",
    "hybrid",
    "performance",
    "running",
    "hyrox",
    "fat-loss",
    "longevity"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=2Synad5Yo-g",
  "setup": [
    "Set up for Seated Cable Row with stable base"
  ],
  "execution": [
    "Execute Seated Cable Row with control and full intent"
  ],
  "coachingCues": [
    "Sit tall",
    "Pull to belly button",
    "Squeeze scapulae"
  ],
  "commonMistakes": [
    "Rounding forward",
    "Using body swing",
    "Shrugging"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "inverted-row"
    }
  ],
  "loadModifiers": [
    "No cable: use band or dumbbell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "dumbbell-row"
  ],
  "regressions": [
    "inverted-row"
  ],
  "alternatives": [
    "lat-pulldown",
    "face-pull"
  ],
  "prerequisites": [
    "Row machine or band base"
  ]
} as MasterExercise;
