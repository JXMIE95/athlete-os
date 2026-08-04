import type { MasterExercise } from "../../../../types/masterExercise";

export const wallAngels: MasterExercise = {
  "version": 1,
  "id": "wall-angels",
  "slug": "wall-angels",
  "name": "Wall Angels",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Thoracic Mobility",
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
    "back"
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
    "Set up for Wall Angels with stable base"
  ],
  "execution": [
    "Execute Wall Angels with control and full intent"
  ],
  "coachingCues": [
    "Lower back, head, hands touch wall",
    "Slide slow without losing contact",
    "Ribs down"
  ],
  "commonMistakes": [
    "Ribs flaring",
    "Hands peeling off wall",
    "Shrugging"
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
      "swapTo": "band-pull-apart"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "wall-slide"
  ],
  "regressions": [
    "band-pull-apart"
  ],
  "alternatives": [
    "shoulder-cars",
    "ytw"
  ],
  "prerequisites": [
    "Back flat to wall"
  ]
} as MasterExercise;
