import type { MasterExercise } from "../../../../types/masterExercise";

export const grannyThrow: MasterExercise = {
  "version": 1,
  "id": "granny-throw",
  "slug": "granny-throw",
  "name": "Granny Throw",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Throws",
  "category": "power",
  "equipment": [
    "medicine_ball"
  ],
  "primaryGoal": "power",
  "movementPattern": "throw",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "power",
  "secondaryQualities": [],
  "transferScore": 73,
  "programming": {
    "repRange": "1-5",
    "setRange": "3-6",
    "tempo": "explosive intent",
    "rpe": "6-8",
    "rest": "2-4 min",
    "frequency": "2-3×/week when fresh"
  },
  "primaryMuscles": [
    "core",
    "shoulders"
  ],
  "secondaryMuscles": [
    "glutes",
    "hip_flexors"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 40,
  "recoveryCost": 34,
  "difficulty": 2,
  "blueprints": [
    "performance",
    "hybrid",
    "running",
    "athletic-foundation",
    "strength"
  ],
  "sports": [
    "general",
    "field",
    "court",
    "olympic"
  ],
  "missionCompatibility": [
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Granny Throw with stable base"
  ],
  "execution": [
    "Execute Granny Throw with control and full intent"
  ],
  "coachingCues": [
    "Underhand scoop path",
    "Extend hips on release",
    "Aim for height not distance"
  ],
  "commonMistakes": [
    "Rounding spine",
    "Stepping too far forward",
    "Using arms only"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No medicine ball: use bodyweight throw or slam alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "scoop-throw"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "med-ball-chest-pass",
    "behind-head-throw"
  ],
  "prerequisites": [
    "Basic throw tolerance"
  ]
} as MasterExercise;
