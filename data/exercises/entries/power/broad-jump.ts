import type { MasterExercise } from "../../../../types/masterExercise";

export const broadJump: MasterExercise = {
  "version": 1,
  "id": "broad-jump",
  "slug": "broad-jump",
  "name": "Broad Jump",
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
    "Set up for Broad Jump with stable base"
  ],
  "execution": [
    "Execute Broad Jump with control and full intent"
  ],
  "coachingCues": [
    "Load hips back",
    "Swing arms for distance",
    "Stick landing"
  ],
  "commonMistakes": [
    "Landing stiff",
    "Leaning too far forward",
    "Short arm swing"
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
      "swapTo": "squat-jump"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "approach-jump"
  ],
  "regressions": [
    "squat-jump"
  ],
  "alternatives": [
    "vertical-jump",
    "single-leg-hop"
  ],
  "prerequisites": [
    "Squat jump base"
  ]
} as MasterExercise;
