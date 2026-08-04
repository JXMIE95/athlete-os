import type { MasterExercise } from "../../../../types/masterExercise";

export const weightedPullUp: MasterExercise = {
  "version": 1,
  "id": "weighted-pull-up",
  "slug": "weighted-pull-up",
  "name": "Weighted Pull-Up",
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
  "videoUrl": "https://www.youtube.com/watch?v=CAwf7n6Luuc",
  "setup": [
    "Set up for Weighted Pull-Up with stable base"
  ],
  "execution": [
    "Execute Weighted Pull-Up with control and full intent"
  ],
  "coachingCues": [
    "Add load minimal",
    "Same mechanics",
    "Full ROM"
  ],
  "commonMistakes": [
    "Kipping with weight",
    "Partial reps",
    "Shoulder pain ignored"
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
    "No barbell: use dumbbell or kettlebell alternative from graph",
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
    "chest-to-bar-pull-up",
    "neutral-grip-pull-up"
  ],
  "prerequisites": [
    "Strict pull-up standard"
  ]
} as MasterExercise;
