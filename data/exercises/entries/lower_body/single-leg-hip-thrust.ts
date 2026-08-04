import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegHipThrust: MasterExercise = {
  "version": 1,
  "id": "single-leg-hip-thrust",
  "slug": "single-leg-hip-thrust",
  "name": "Single-Leg Hip Thrust",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Hip Thrust",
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
  "videoUrl": "https://www.youtube.com/watch?v=Zfr6wizR8rs",
  "setup": [
    "Set up for Single-Leg Hip Thrust with stable base"
  ],
  "execution": [
    "Execute Single-Leg Hip Thrust with control and full intent"
  ],
  "coachingCues": [
    "Pelvis level",
    "Drive through heel",
    "Pause at top"
  ],
  "commonMistakes": [
    "Hips rotating",
    "Using hamstring not glute",
    "Bench sliding"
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
      "swapTo": "single-leg-glute-bridge"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "barbell-hip-thrust"
  ],
  "regressions": [
    "single-leg-glute-bridge"
  ],
  "alternatives": [
    "banded-hip-thrust",
    "single-leg-rdl"
  ],
  "prerequisites": [
    "Bilateral hip thrust"
  ]
} as MasterExercise;
