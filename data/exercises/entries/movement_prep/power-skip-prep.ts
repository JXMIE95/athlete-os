import type { MasterExercise } from "../../../../types/masterExercise";

export const powerSkipPrep: MasterExercise = {
  "version": 1,
  "id": "power-skip-prep",
  "slug": "power-skip-prep",
  "name": "Power Skip Prep",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Dynamic Warm-up",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "locomotion",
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
  "fatigueCost": 14,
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
    "Set up for Power Skip Prep with stable base"
  ],
  "execution": [
    "Execute Power Skip Prep with control and full intent"
  ],
  "coachingCues": [
    "Vertical intent",
    "Stiff ankle on contact",
    "Short ground contact"
  ],
  "commonMistakes": [
    "Horizontal only",
    "Soft long contacts",
    "Volume before quality"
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
      "swapTo": "b-skip"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "a-skip"
  ],
  "regressions": [
    "b-skip"
  ],
  "alternatives": [
    "touchdown-skip-prep",
    "ankle-bounce-prep"
  ],
  "prerequisites": [
    "Skip mechanics clean"
  ]
} as MasterExercise;
