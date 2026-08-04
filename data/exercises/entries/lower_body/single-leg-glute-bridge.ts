import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegGluteBridge: MasterExercise = {
  "version": 1,
  "id": "single-leg-glute-bridge",
  "slug": "single-leg-glute-bridge",
  "name": "Single-Leg Glute Bridge",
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
    "Set up for Single-Leg Glute Bridge with stable base"
  ],
  "execution": [
    "Execute Single-Leg Glute Bridge with control and full intent"
  ],
  "coachingCues": [
    "Level hips",
    "Hamstring not cramping",
    "Full extension"
  ],
  "commonMistakes": [
    "Hips dropping",
    "Arching back",
    "Rushing reps"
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
    "single-leg-hip-thrust",
    "single-leg-rdl"
  ],
  "prerequisites": [
    "Bilateral bridge standard"
  ]
} as MasterExercise;
