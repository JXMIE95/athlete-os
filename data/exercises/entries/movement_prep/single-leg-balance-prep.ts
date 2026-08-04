import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegBalancePrep: MasterExercise = {
  "version": 1,
  "id": "single-leg-balance-prep",
  "slug": "single-leg-balance-prep",
  "name": "Single-Leg Balance Prep",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Foot & Ankle",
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
    "calves"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "ankle": "low",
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
  "videoUrl": "https://www.youtube.com/watch?v=S4z_yVcwhzA",
  "setup": [
    "Set up for Single-Leg Balance Prep with stable base"
  ],
  "execution": [
    "Execute Single-Leg Balance Prep with control and full intent"
  ],
  "coachingCues": [
    "Soft knee",
    "Glute engaged",
    "30-45s holds"
  ],
  "commonMistakes": [
    "Locked knee",
    "Hip hiking",
    "Looking down collapsing posture"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "ankle",
      "action": "swap",
      "severity": 3,
      "swapTo": "short-foot-drill"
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
    "short-foot-drill"
  ],
  "alternatives": [
    "march-skip",
    "standing-hip-flexor-march"
  ],
  "prerequisites": [
    "Short foot drill"
  ]
} as MasterExercise;
