import type { MasterExercise } from "../../../../types/masterExercise";

export const hurdleHop: MasterExercise = {
  "version": 1,
  "id": "hurdle-hop",
  "slug": "hurdle-hop",
  "name": "Hurdle Hop",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Plyometrics",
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
  "primaryQuality": "elasticity",
  "secondaryQualities": [
    "power"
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
    "ankle": "moderate"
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
    "Set up for Hurdle Hop with stable base"
  ],
  "execution": [
    "Execute Hurdle Hop with control and full intent"
  ],
  "coachingCues": [
    "Minimal clearance needed",
    "Quick contacts over hurdles",
    "Stay tall"
  ],
  "commonMistakes": [
    "High hurdles too soon",
    "Trailing leg hitting",
    "Sitting in hips"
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
      "swapTo": "tuck-jump"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "continuous-hurdle-hop"
  ],
  "regressions": [
    "tuck-jump"
  ],
  "alternatives": [
    "lateral-hurdle-hop",
    "single-leg-hop"
  ],
  "prerequisites": [
    "Tuck jump control"
  ]
} as MasterExercise;
