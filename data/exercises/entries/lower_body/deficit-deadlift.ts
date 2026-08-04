import type { MasterExercise } from "../../../../types/masterExercise";

export const deficitDeadlift: MasterExercise = {
  "version": 1,
  "id": "deficit-deadlift",
  "slug": "deficit-deadlift",
  "name": "Deficit Deadlift",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 52,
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Zfr6wizR8rs",
  "setup": [
    "Set up for Deficit Deadlift with stable base"
  ],
  "execution": [
    "Execute Deficit Deadlift with control and full intent"
  ],
  "coachingCues": [
    "Small plate deficit",
    "Same hip hinge",
    "Control off floor"
  ],
  "commonMistakes": [
    "Deficit too large",
    "Hips rising first",
    "Rounded pull"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "romanian-deadlift"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "conventional-deadlift"
  ],
  "regressions": [
    "romanian-deadlift"
  ],
  "alternatives": [
    "paused-deadlift",
    "block-pull"
  ],
  "prerequisites": [
    "Conventional deadlift"
  ]
} as MasterExercise;
