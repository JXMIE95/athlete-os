import type { MasterExercise } from "../../../../types/masterExercise";

export const standingHipCars: MasterExercise = {
  "version": 1,
  "id": "standing-hip-cars",
  "slug": "standing-hip-cars",
  "name": "Standing Hip CARs",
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
  "videoUrl": "https://www.youtube.com/watch?v=L_xrDAtykMI",
  "setup": [
    "Set up for Standing Hip CARs with stable base"
  ],
  "execution": [
    "Execute Standing Hip CARs with control and full intent"
  ],
  "coachingCues": [
    "Hold support lightly",
    "Slow circles",
    "Stay tall"
  ],
  "commonMistakes": [
    "Gripping support hard",
    "Trunk lean",
    "Rushing circles"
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
      "swapTo": "standing-hip-flexor-march"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "hip-cars"
  ],
  "regressions": [
    "standing-hip-flexor-march"
  ],
  "alternatives": [
    "single-leg-balance-prep",
    "monster-walk-forward"
  ],
  "prerequisites": [
    "Balance assist available"
  ]
} as MasterExercise;
