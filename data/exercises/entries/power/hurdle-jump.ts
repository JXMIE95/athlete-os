import type { MasterExercise } from "../../../../types/masterExercise";

export const hurdleJump: MasterExercise = {
  "version": 1,
  "id": "hurdle-jump",
  "slug": "hurdle-jump",
  "name": "Hurdle Jump",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Jumping",
  "category": "power",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "jump",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "power",
  "secondaryQualities": [
    "elasticity"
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
    "field",
    "court",
    "olympic"
  ],
  "missionCompatibility": [
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=09yR5a4u-6A",
  "setup": [
    "Set up for Hurdle Jump with stable base"
  ],
  "execution": [
    "Execute Hurdle Jump with control and full intent"
  ],
  "coachingCues": [
    "Approach with rhythm",
    "Penultimate step loaded",
    "Full extension at takeoff"
  ],
  "commonMistakes": [
    "Approach too fast early",
    "Single-step takeoff only",
    "Drifting on takeoff"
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
      "swapTo": "single-leg-hop"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "lateral-hurdle-hop"
  ],
  "regressions": [
    "single-leg-hop"
  ],
  "alternatives": [
    "approach-jump",
    "continuous-hurdle-hop"
  ],
  "prerequisites": [
    "Single-leg hop standard"
  ]
} as MasterExercise;
