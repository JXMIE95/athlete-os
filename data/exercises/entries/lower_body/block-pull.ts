import type { MasterExercise } from "../../../../types/masterExercise";

export const blockPull: MasterExercise = {
  "version": 1,
  "id": "block-pull",
  "slug": "block-pull",
  "name": "Block Pull",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Deadlift",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 55,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "hamstrings",
    "glutes"
  ],
  "secondaryMuscles": [
    "back",
    "core"
  ],
  "jointStress": {
    "lowerBack": "high",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 75,
  "recoveryCost": 64,
  "difficulty": 4,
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=op9kVnSso6Q",
  "setup": [
    "Set up for Block Pull with stable base"
  ],
  "execution": [
    "Execute Block Pull with control and full intent"
  ],
  "coachingCues": [
    "Reduced ROM from blocks",
    "Same bar path",
    "Strong top finish"
  ],
  "commonMistakes": [
    "Blocks too high",
    "Soft mid-back",
    "Jerking off blocks"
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
      "swapTo": "conventional-deadlift"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "rack-pull"
  ],
  "regressions": [
    "conventional-deadlift"
  ],
  "alternatives": [
    "paused-deadlift",
    "snatch-grip-deadlift"
  ],
  "prerequisites": [
    "Rack pull familiarity"
  ]
} as MasterExercise;
