import type { MasterExercise } from "../../../../types/masterExercise";

export const upperTrapStretch: MasterExercise = {
  "version": 1,
  "id": "upper-trap-stretch",
  "slug": "upper-trap-stretch",
  "name": "Upper Trap Stretch",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Neck",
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
    "shoulders"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "shoulder": "low"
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
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Upper Trap Stretch with stable base"
  ],
  "execution": [
    "Execute Upper Trap Stretch with control and full intent"
  ],
  "coachingCues": [
    "Ear to shoulder gently",
    "Opposite hand behind back",
    "30s hold"
  ],
  "commonMistakes": [
    "Shrugging into stretch",
    "Rotating head aggressively",
    "Painful nerve symptoms"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 3,
      "swapTo": "levator-scap-stretch"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "chin-tuck"
  ],
  "regressions": [
    "levator-scap-stretch"
  ],
  "alternatives": [
    "neck-cars",
    "band-pull-apart"
  ],
  "prerequisites": [
    "Shoulder down first"
  ]
} as MasterExercise;
