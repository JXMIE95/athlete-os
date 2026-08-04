import type { MasterExercise } from "../../../../types/masterExercise";

export const proneCervicalExtensionIso: MasterExercise = {
  "version": 1,
  "id": "prone-cervical-extension-iso",
  "slug": "prone-cervical-extension-iso",
  "name": "Prone Cervical Extension Isometric",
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
    "Set up for Prone Cervical Extension Isometric with stable base"
  ],
  "execution": [
    "Execute Prone Cervical Extension Isometric with control and full intent"
  ],
  "coachingCues": [
    "Lift head 1 inch",
    "Hold 5-10s",
    "Eyes down"
  ],
  "commonMistakes": [
    "Hyperextending cervical",
    "Max height",
    "High rep fatigue"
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
    "wall-angels",
    "dead-hang-prep"
  ],
  "prerequisites": [
    "Prone tolerance"
  ]
} as MasterExercise;
