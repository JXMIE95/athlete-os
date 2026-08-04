import type { MasterExercise } from "../../../../types/masterExercise";

export const weightedStepUp: MasterExercise = {
  "version": 1,
  "id": "weighted-step-up",
  "slug": "weighted-step-up",
  "name": "Weighted Step-Up",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Step Up",
  "category": "strength",
  "equipment": [
    "box",
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "step",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [],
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
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings"
  ],
  "jointStress": {
    "knee": "moderate",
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Set up for Weighted Step-Up with stable base"
  ],
  "execution": [
    "Execute Weighted Step-Up with control and full intent"
  ],
  "coachingCues": [
    "Load at sides or goblet",
    "Same leg drives",
    "Slow eccentric down"
  ],
  "commonMistakes": [
    "Loading before pattern",
    "Jerking with back leg",
    "Truncated ROM"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "step-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "high-box-step-up"
  ],
  "regressions": [
    "step-up"
  ],
  "alternatives": [
    "bulgarian-split-squat",
    "single-leg-press"
  ],
  "prerequisites": [
    "Bodyweight step-up"
  ]
} as MasterExercise;
