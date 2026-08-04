import type { MasterExercise } from "../../../../types/masterExercise";

export const frontFootElevatedSplitSquat: MasterExercise = {
  "version": 1,
  "id": "front-foot-elevated-split-squat",
  "slug": "front-foot-elevated-split-squat",
  "name": "Front-Foot Elevated Split Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Split Squat",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "lunge",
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Set up for Front-Foot Elevated Split Squat with stable base"
  ],
  "execution": [
    "Execute Front-Foot Elevated Split Squat with control and full intent"
  ],
  "coachingCues": [
    "Small front plate",
    "More knee travel",
    "Stay upright"
  ],
  "commonMistakes": [
    "Excessive elevation",
    "Heel lifting",
    "Losing balance"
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
      "swapTo": "dumbbell-split-squat"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "split-squat"
  ],
  "regressions": [
    "dumbbell-split-squat"
  ],
  "alternatives": [
    "deficit-lunge",
    "step-up"
  ],
  "prerequisites": [
    "Split squat control"
  ]
} as MasterExercise;
