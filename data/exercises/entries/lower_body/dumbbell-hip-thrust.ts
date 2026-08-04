import type { MasterExercise } from "../../../../types/masterExercise";

export const dumbbellHipThrust: MasterExercise = {
  "version": 1,
  "id": "dumbbell-hip-thrust",
  "slug": "dumbbell-hip-thrust",
  "name": "Dumbbell Hip Thrust",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Hip Thrust",
  "category": "strength",
  "equipment": [
    "dumbbell"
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
  "videoUrl": "https://www.youtube.com/watch?v=SEdqd1n0cvg",
  "setup": [
    "Set up for Dumbbell Hip Thrust with stable base"
  ],
  "execution": [
    "Execute Dumbbell Hip Thrust with control and full intent"
  ],
  "coachingCues": [
    "DB on hip crease",
    "Same setup as barbell",
    "Squeeze at top"
  ],
  "commonMistakes": [
    "DB sliding",
    "Feet wrong distance",
    "Neck extension"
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
      "swapTo": "glute-bridge"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "barbell-hip-thrust"
  ],
  "regressions": [
    "glute-bridge"
  ],
  "alternatives": [
    "hip-thrust-machine",
    "banded-hip-thrust"
  ],
  "prerequisites": [
    "Glute bridge standard"
  ]
} as MasterExercise;
