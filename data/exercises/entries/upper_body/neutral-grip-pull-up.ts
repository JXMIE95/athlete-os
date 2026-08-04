import type { MasterExercise } from "../../../../types/masterExercise";

export const neutralGripPullUp: MasterExercise = {
  "version": 1,
  "id": "neutral-grip-pull-up",
  "slug": "neutral-grip-pull-up",
  "name": "Neutral-Grip Pull-Up",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Pull",
  "category": "strength",
  "equipment": [
    "bodyweight"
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
    "Set up for Neutral-Grip Pull-Up with stable base"
  ],
  "execution": [
    "Execute Neutral-Grip Pull-Up with control and full intent"
  ],
  "coachingCues": [
    "Palms facing",
    "Elbows to ribs",
    "Full hang"
  ],
  "commonMistakes": [
    "Shrugging",
    "Incomplete ROM",
    "Swinging"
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
      "swapTo": "chin-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pull-up"
  ],
  "regressions": [
    "chin-up"
  ],
  "alternatives": [
    "towel-grip-pull-up",
    "band-assisted-pull-up"
  ],
  "prerequisites": [
    "Pull-up or chin base"
  ]
} as MasterExercise;
