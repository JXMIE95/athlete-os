import type { MasterExercise } from "../../../../types/masterExercise";

export const stiffLegDeadlift: MasterExercise = {
  "version": 1,
  "id": "stiff-leg-deadlift",
  "slug": "stiff-leg-deadlift",
  "name": "Stiff-Leg Deadlift",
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
  "movementComplexity": 3,
  "skillLevel": 3,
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=nWyx81AfTos",
  "setup": [
    "Set up for Stiff-Leg Deadlift with stable base"
  ],
  "execution": [
    "Execute Stiff-Leg Deadlift with control and full intent"
  ],
  "coachingCues": [
    "Soft knee bend",
    "Hinge until hamstring limit",
    "Bar close to legs"
  ],
  "commonMistakes": [
    "Rounding lumbar",
    "Bar far from legs",
    "Going too heavy"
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
      "swapTo": "kettlebell-deadlift"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "romanian-deadlift"
  ],
  "regressions": [
    "kettlebell-deadlift"
  ],
  "alternatives": [
    "good-morning",
    "snatch-grip-deadlift"
  ],
  "prerequisites": [
    "Romanian or KB deadlift"
  ]
} as MasterExercise;
