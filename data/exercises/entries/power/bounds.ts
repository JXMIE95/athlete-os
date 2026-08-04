import type { MasterExercise } from "../../../../types/masterExercise";

export const bounds: MasterExercise = {
  "version": 1,
  "id": "bounds",
  "slug": "bounds",
  "name": "Bounds",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "elasticity",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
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
    "Set up for Bounds with stable base"
  ],
  "execution": [
    "Execute Bounds with control and full intent"
  ],
  "coachingCues": [
    "Push off back leg",
    "Drive front knee up",
    "Cover distance with control"
  ],
  "commonMistakes": [
    "Overstriding",
    "Sitting in hips",
    "Slapping ground"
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
      "swapTo": "pogo-hop"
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
    "pogo-hop"
  ],
  "alternatives": [
    "power-skip",
    "straight-leg-bound"
  ],
  "prerequisites": [
    "Pogo hop and skip base"
  ]
} as MasterExercise;
