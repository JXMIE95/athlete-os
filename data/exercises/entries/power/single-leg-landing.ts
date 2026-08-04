import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegLanding: MasterExercise = {
  "version": 1,
  "id": "single-leg-landing",
  "slug": "single-leg-landing",
  "name": "Single-Leg Landing",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Landing",
  "category": "power",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "land",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "deceleration",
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
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "core",
    "hamstrings"
  ],
  "jointStress": {
    "knee": "high",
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
    "Set up for Single-Leg Landing with stable base"
  ],
  "execution": [
    "Execute Single-Leg Landing with control and full intent"
  ],
  "coachingCues": [
    "Level hips on contact",
    "Soft knee bend",
    "Hold balance 2 sec"
  ],
  "commonMistakes": [
    "Hip drop on stance leg",
    "Valgus collapse",
    "Arms not counterbalancing"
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
      "swapTo": "stick-landing"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "altitude-landing"
  ],
  "regressions": [
    "stick-landing"
  ],
  "alternatives": [
    "single-leg-hop",
    "depth-drop"
  ],
  "prerequisites": [
    "Bilateral stick landing"
  ]
} as MasterExercise;
