import type { MasterExercise } from "../../../../types/masterExercise";

export const altitudeLanding: MasterExercise = {
  "version": 1,
  "id": "altitude-landing",
  "slug": "altitude-landing",
  "name": "Altitude Landing",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Landing",
  "category": "power",
  "equipment": [
    "box",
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
    "Set up for Altitude Landing with stable base"
  ],
  "execution": [
    "Execute Altitude Landing with control and full intent"
  ],
  "coachingCues": [
    "Land from moderate height",
    "Same mechanics as stick",
    "Step down between reps"
  ],
  "commonMistakes": [
    "Height before control",
    "Rebounding immediately",
    "Heel striking"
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
      "swapTo": "single-leg-landing"
    }
  ],
  "loadModifiers": [
    "No box: use squat jump or countermovement jump from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "depth-drop"
  ],
  "regressions": [
    "single-leg-landing"
  ],
  "alternatives": [
    "box-jump",
    "drop-landing"
  ],
  "prerequisites": [
    "Single-leg landing standard"
  ]
} as MasterExercise;
