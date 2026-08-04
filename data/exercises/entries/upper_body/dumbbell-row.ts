import type { MasterExercise } from "../../../../types/masterExercise";

export const dumbbellRow: MasterExercise = {
  "version": 1,
  "id": "dumbbell-row",
  "slug": "dumbbell-row",
  "name": "Dumbbell Row",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Pull",
  "category": "strength",
  "equipment": [
    "dumbbell"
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
    "Set up for Dumbbell Row with stable base"
  ],
  "execution": [
    "Execute Dumbbell Row with control and full intent"
  ],
  "coachingCues": [
    "Hinge support",
    "Pull elbow back",
    "Pause at top"
  ],
  "commonMistakes": [
    "Torso rotation",
    "Shrugging",
    "Momentum row"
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
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "single-arm-row"
  ],
  "regressions": [
    "inverted-row"
  ],
  "alternatives": [
    "chest-supported-row",
    "cable-row"
  ],
  "prerequisites": [
    "Inverted row base"
  ]
} as MasterExercise;
