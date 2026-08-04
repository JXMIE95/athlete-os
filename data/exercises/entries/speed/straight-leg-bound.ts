import type { MasterExercise } from "../../../../types/masterExercise";

export const straightLegBound: MasterExercise = {
  "version": 1,
  "id": "straight-leg-bound",
  "slug": "straight-leg-bound",
  "name": "Straight Leg Bound",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "skill",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 85,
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
  "fatigueCost": 45,
  "recoveryCost": 34,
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
    "Set up for Straight Leg Bound with stable base"
  ],
  "execution": [
    "Execute Straight Leg Bound with control and full intent"
  ],
  "coachingCues": [
    "Straight legs paw ground",
    "Pull from hip",
    "Cover distance tall"
  ],
  "commonMistakes": [
    "Bending knees",
    "Reaching with foot",
    "Leaning back"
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
      "swapTo": "ankling-drill"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "cycling-drill"
  ],
  "regressions": [
    "ankling-drill"
  ],
  "alternatives": [
    "bounds",
    "butt-kick-run"
  ],
  "prerequisites": [
    "Ankling drill standard"
  ]
} as MasterExercise;
