import type { MasterExercise } from "../../../../types/masterExercise";

export const frogPump: MasterExercise = {
  "version": 1,
  "id": "frog-pump",
  "slug": "frog-pump",
  "name": "Frog Pump",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Glute Bridge",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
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
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 30,
  "recoveryCost": 26,
  "difficulty": 1,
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
  "videoUrl": "https://www.youtube.com/watch?v=FnCmf-bXCGM",
  "setup": [
    "Set up for Frog Pump with stable base"
  ],
  "execution": [
    "Execute Frog Pump with control and full intent"
  ],
  "coachingCues": [
    "Soles together knees out",
    "Small ROM high reps",
    "Squeeze glutes"
  ],
  "commonMistakes": [
    "Using lumbar extension",
    "Feet too far from hips",
    "Momentum bouncing"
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
      "swapTo": "hip-hinge-dowel"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "glute-bridge"
  ],
  "regressions": [
    "hip-hinge-dowel"
  ],
  "alternatives": [
    "banded-hip-thrust",
    "single-leg-glute-bridge"
  ],
  "prerequisites": [
    "Bridge pattern awareness"
  ]
} as MasterExercise;
