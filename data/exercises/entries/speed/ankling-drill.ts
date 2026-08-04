import type { MasterExercise } from "../../../../types/masterExercise";

export const anklingDrill: MasterExercise = {
  "version": 1,
  "id": "ankling-drill",
  "slug": "ankling-drill",
  "name": "Ankling Drill",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Running Mechanics",
  "category": "skill",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "skill",
  "movementPattern": "locomotion",
  "movementIntent": [
    "improve_skill",
    "develop_power"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "skill",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 80,
  "programming": {
    "repRange": "10-30m or 3-8 reps",
    "setRange": "4-8",
    "tempo": "quality contacts",
    "rpe": "7-9",
    "rest": "full walk-back",
    "frequency": "2-4×/week"
  },
  "primaryMuscles": [
    "hip_flexors",
    "calves"
  ],
  "secondaryMuscles": [
    "glutes",
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 26,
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
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "improve_skill",
    "develop_power"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=S4z_yVcwhzA",
  "setup": [
    "Set up for Ankling Drill with stable base"
  ],
  "execution": [
    "Execute Ankling Drill with control and full intent"
  ],
  "coachingCues": [
    "Stiff ankle quick cycles",
    "Minimal knee lift",
    "Short 10-20m reps"
  ],
  "commonMistakes": [
    "Flat foot slap",
    "Too much knee drive",
    "Long ground contact"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "ankling"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "straight-leg-bound"
  ],
  "regressions": [
    "ankling"
  ],
  "alternatives": [
    "pawing-drill",
    "ankling-bound"
  ],
  "prerequisites": [
    "Ankling base"
  ]
} as MasterExercise;
