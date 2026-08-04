import type { MasterExercise } from "../../../../types/masterExercise";

export const chinTuck: MasterExercise = {
  "version": 1,
  "id": "chin-tuck",
  "slug": "chin-tuck",
  "name": "Chin Tuck",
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
    "Set up for Chin Tuck with stable base"
  ],
  "execution": [
    "Execute Chin Tuck with control and full intent"
  ],
  "coachingCues": [
    "Slide chin straight back",
    "Hold 3-5s",
    "Keep eyes level"
  ],
  "commonMistakes": [
    "Looking down",
    "Forcing double chin hard",
    "Holding breath"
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
      "swapTo": "upper-trap-stretch"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "neck-cars"
  ],
  "regressions": [
    "upper-trap-stretch"
  ],
  "alternatives": [
    "wall-angels",
    "cervical-rotation-mob"
  ],
  "prerequisites": [
    "No acute cervical injury"
  ]
} as MasterExercise;
