import type { MasterExercise } from "../../../../types/masterExercise";

export const chestPassReactive: MasterExercise = {
  "version": 1,
  "id": "chest-pass-reactive",
  "slug": "chest-pass-reactive",
  "name": "Reactive Chest Pass",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "power",
  "secondaryQualities": [],
  "transferScore": 78,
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
  "fatigueCost": 50,
  "recoveryCost": 43,
  "difficulty": 3,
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
  "videoUrl": "https://www.youtube.com/watch?v=cnyTQDSE884",
  "setup": [
    "Set up for Reactive Chest Pass with stable base"
  ],
  "execution": [
    "Execute Reactive Chest Pass with control and full intent"
  ],
  "coachingCues": [
    "Receive and return quickly",
    "Stable athletic base",
    "Minimal reset time"
  ],
  "commonMistakes": [
    "Catching with stiff arms",
    "Feet too narrow",
    "Slow return"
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
      "swapTo": "scoop-throw"
    }
  ],
  "loadModifiers": [
    "No medicine ball: use bodyweight throw or slam alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "rotational-scoop-throw"
  ],
  "regressions": [
    "scoop-throw"
  ],
  "alternatives": [
    "med-ball-chest-pass",
    "reactive-shuffle"
  ],
  "prerequisites": [
    "Partner or wall pass base"
  ]
} as MasterExercise;
