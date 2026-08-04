import type { MasterExercise } from "../../../../types/masterExercise";

export const cervicalRotationMob: MasterExercise = {
  "version": 1,
  "id": "cervical-rotation-mob",
  "slug": "cervical-rotation-mob",
  "name": "Cervical Rotation Mobilization",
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
    "Set up for Cervical Rotation Mobilization with stable base"
  ],
  "execution": [
    "Execute Cervical Rotation Mobilization with control and full intent"
  ],
  "coachingCues": [
    "Rotate slowly each side",
    "Stay tall",
    "Pause at end"
  ],
  "commonMistakes": [
    "Rotating through pain",
    "Shrugging",
    "Fast oscillations"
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
      "swapTo": "neck-cars"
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
    "neck-cars"
  ],
  "alternatives": [
    "upper-trap-stretch",
    "open-book-stretch"
  ],
  "prerequisites": [
    "Chin tuck standard"
  ]
} as MasterExercise;
