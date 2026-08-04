import type { MasterExercise } from "../../../../types/masterExercise";

export const latPulldown: MasterExercise = {
  "version": 1,
  "id": "lat-pulldown",
  "slug": "lat-pulldown",
  "name": "Lat Pulldown",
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
    "lowerBack": "low"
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
  "videoUrl": "https://www.youtube.com/watch?v=CAwf7n6Luuc",
  "setup": [
    "Set up for Lat Pulldown with stable base"
  ],
  "execution": [
    "Execute Lat Pulldown with control and full intent"
  ],
  "coachingCues": [
    "Thigh pad secure",
    "Pull to upper chest",
    "Control up"
  ],
  "commonMistakes": [
    "Leaning too far back",
    "Pulling behind neck",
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
      "swapTo": "band-assisted-pull-up"
    }
  ],
  "loadModifiers": [
    "No cable: use band or dumbbell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pull-up"
  ],
  "regressions": [
    "band-assisted-pull-up"
  ],
  "alternatives": [
    "cable-row",
    "neutral-grip-pull-up"
  ],
  "prerequisites": [
    "Scap control base"
  ]
} as MasterExercise;
