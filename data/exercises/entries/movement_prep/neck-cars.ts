import type { MasterExercise } from "../../../../types/masterExercise";

export const neckCars: MasterExercise = {
  "version": 1,
  "id": "neck-cars",
  "slug": "neck-cars",
  "name": "Neck CARs",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Joint Preparation",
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
    "core"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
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
    "Set up for Neck CARs with stable base"
  ],
  "execution": [
    "Execute Neck CARs with control and full intent"
  ],
  "coachingCues": [
    "Small slow circles",
    "Shoulders relaxed",
    "Stop before dizziness"
  ],
  "commonMistakes": [
    "Full aggressive circles",
    "Compression symptoms",
    "Holding breath"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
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
    "chin-tuck"
  ],
  "regressions": [
    "upper-trap-stretch"
  ],
  "alternatives": [
    "cervical-rotation-mob",
    "wall-angels"
  ],
  "prerequisites": [
    "No acute cervical pain"
  ]
} as MasterExercise;
