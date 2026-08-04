import type { MasterExercise } from "../../../../types/masterExercise";

export const chestToBarPullUp: MasterExercise = {
  "version": 1,
  "id": "chest-to-bar-pull-up",
  "slug": "chest-to-bar-pull-up",
  "name": "Chest-to-Bar Pull-Up",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "stability"
  ],
  "transferScore": 69,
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
  "fatigueCost": 85,
  "recoveryCost": 72,
  "difficulty": 5,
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
  "videoUrl": "https://www.youtube.com/watch?v=eGo4IYlbE5g",
  "setup": [
    "Set up for Chest-to-Bar Pull-Up with stable base"
  ],
  "execution": [
    "Execute Chest-to-Bar Pull-Up with control and full intent"
  ],
  "coachingCues": [
    "Higher pull intent",
    "Hollow body",
    "Control down"
  ],
  "commonMistakes": [
    "Excessive kip",
    "Shoulders rolling",
    "Half reps called full"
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
      "swapTo": "pull-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "weighted-pull-up"
  ],
  "regressions": [
    "pull-up"
  ],
  "alternatives": [
    "chin-up",
    "pull-up"
  ],
  "prerequisites": [
    "Pull-up standard"
  ]
} as MasterExercise;
