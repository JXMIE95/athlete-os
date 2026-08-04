import type { MasterExercise } from "../../../../types/masterExercise";

export const hipAirplanePrep: MasterExercise = {
  "version": 1,
  "id": "hip-airplane-prep",
  "slug": "hip-airplane-prep",
  "name": "Hip Airplane Prep",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Hip Mobility",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "mobility",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 52,
  "programming": {
    "repRange": "5-12",
    "setRange": "2-4",
    "tempo": "slow owned ROM",
    "rpe": "4-6",
    "rest": "30-60 sec",
    "frequency": "daily or pre-session"
  },
  "primaryMuscles": [
    "glutes",
    "hip_flexors"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "hip": "low",
    "knee": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 8,
  "recoveryCost": 3,
  "difficulty": 1,
  "blueprints": [
    "athletic-foundation",
    "longevity",
    "return-to-sport",
    "running",
    "hybrid",
    "strength",
    "performance"
  ],
  "sports": [
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Zfr6wizR8rs",
  "setup": [
    "Set up for Hip Airplane Prep with stable base"
  ],
  "execution": [
    "Execute Hip Airplane Prep with control and full intent"
  ],
  "coachingCues": [
    "Hinge with rotation open/close",
    "Slow tempo",
    "Glute loaded"
  ],
  "commonMistakes": [
    "Rotating through knee",
    "Loss of balance speeding up",
    "No hinge first"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "hip"
  ],
  "painModifiers": [
    {
      "area": "hip",
      "action": "swap",
      "severity": 3,
      "swapTo": "standing-hip-cars"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "single-leg-rdl"
  ],
  "regressions": [
    "standing-hip-cars"
  ],
  "alternatives": [
    "cossack-squat",
    "single-leg-balance-prep"
  ],
  "prerequisites": [
    "Single-leg RDL pattern"
  ]
} as MasterExercise;
