import type { MasterExercise } from "../../../../types/masterExercise";

export const towelGripPullUp: MasterExercise = {
  "version": 1,
  "id": "towel-grip-pull-up",
  "slug": "towel-grip-pull-up",
  "name": "Towel Grip Pull-Up",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Grip",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "work_capacity",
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
    "biceps",
    "back"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "moderate"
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
    "Set up for Towel Grip Pull-Up with stable base"
  ],
  "execution": [
    "Execute Towel Grip Pull-Up with control and full intent"
  ],
  "coachingCues": [
    "Towels secure",
    "Crush grip throughout",
    "Full ROM if possible"
  ],
  "commonMistakes": [
    "Towel slipping",
    "Kipping",
    "Elbow pain from grip"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "dead-hang"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "neutral-grip-pull-up"
  ],
  "regressions": [
    "dead-hang"
  ],
  "alternatives": [
    "pull-up",
    "plate-pinch-hold"
  ],
  "prerequisites": [
    "Pull-up and hang base"
  ]
} as MasterExercise;
