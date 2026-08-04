import type { MasterExercise } from "../../../../types/masterExercise";

export const singleArmRow: MasterExercise = {
  "version": 1,
  "id": "single-arm-row",
  "slug": "single-arm-row",
  "name": "Single-Arm Row",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Pull",
  "category": "strength",
  "equipment": [
    "barbell"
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
    "Set up for Single-Arm Row with stable base"
  ],
  "execution": [
    "Execute Single-Arm Row with control and full intent"
  ],
  "coachingCues": [
    "Support hand stable",
    "Pull to hip",
    "No trunk rotation"
  ],
  "commonMistakes": [
    "Rotating torso",
    "Shrugging",
    "Using momentum"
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
    "No barbell: use dumbbell or kettlebell alternative from graph",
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
    "meadows-row",
    "cable-row"
  ],
  "prerequisites": [
    "Bilateral row base"
  ]
} as MasterExercise;
