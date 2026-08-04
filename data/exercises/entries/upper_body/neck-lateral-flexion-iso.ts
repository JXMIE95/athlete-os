import type { MasterExercise } from "../../../../types/masterExercise";

export const neckLateralFlexionIso: MasterExercise = {
  "version": 1,
  "id": "neck-lateral-flexion-iso",
  "slug": "neck-lateral-flexion-iso",
  "name": "Neck Lateral Flexion Isometric",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Neck",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "rotate",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "coordination",
    "mobility"
  ],
  "transferScore": 72,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "shoulders"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 30,
  "recoveryCost": 26,
  "difficulty": 1,
  "blueprints": [
    "athletic-foundation",
    "strength",
    "hypertrophy",
    "hybrid",
    "performance",
    "running",
    "hyrox",
    "fat-loss",
    "longevity"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Neck Lateral Flexion Isometric with stable base"
  ],
  "execution": [
    "Execute Neck Lateral Flexion Isometric with control and full intent"
  ],
  "coachingCues": [
    "Resist side of head",
    "Shoulders down",
    "Even both sides"
  ],
  "commonMistakes": [
    "Shrugging",
    "Rotating head",
    "Forced painful range"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "chin-tuck"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "neck-flexion-iso"
  ],
  "regressions": [
    "chin-tuck"
  ],
  "alternatives": [
    "neck-extension-iso",
    "band-pull-apart"
  ],
  "prerequisites": [
    "Neck iso base"
  ]
} as MasterExercise;
