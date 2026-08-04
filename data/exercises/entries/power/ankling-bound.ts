import type { MasterExercise } from "../../../../types/masterExercise";

export const anklingBound: MasterExercise = {
  "version": 1,
  "id": "ankling-bound",
  "slug": "ankling-bound",
  "name": "Ankling Bound",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Bounding",
  "category": "power",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "elasticity",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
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
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "moderate",
    "lowerBack": "low"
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
    "running",
    "field",
    "team",
    "court",
    "olympic"
  ],
  "missionCompatibility": [
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Set up for Ankling Bound with stable base"
  ],
  "execution": [
    "Execute Ankling Bound with control and full intent"
  ],
  "coachingCues": [
    "Quick ankle pushes",
    "Minimal knee bend",
    "Short bounds"
  ],
  "commonMistakes": [
    "Knee-dominant",
    "Long ground contact",
    "Volume before rhythm"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "knee",
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "power-skip"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "alternating-bound"
  ],
  "regressions": [
    "power-skip"
  ],
  "alternatives": [
    "ankling",
    "ankling-drill"
  ],
  "prerequisites": [
    "Power skip or ankling base"
  ]
} as MasterExercise;
