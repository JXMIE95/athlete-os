import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegBound: MasterExercise = {
  "version": 1,
  "id": "single-leg-bound",
  "slug": "single-leg-bound",
  "name": "Single-Leg Bound",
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
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set up for Single-Leg Bound with stable base"
  ],
  "execution": [
    "Execute Single-Leg Bound with control and full intent"
  ],
  "coachingCues": [
    "Same leg repeated",
    "Level pelvis",
    "Stick last rep"
  ],
  "commonMistakes": [
    "Hip drop",
    "Crossing midline",
    "Too much distance too soon"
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
      "swapTo": "alternating-bound"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "lateral-bound"
  ],
  "regressions": [
    "alternating-bound"
  ],
  "alternatives": [
    "single-leg-hop",
    "skater-hop"
  ],
  "prerequisites": [
    "Alternating bound standard"
  ]
} as MasterExercise;
