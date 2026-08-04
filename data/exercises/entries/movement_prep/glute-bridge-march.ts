import type { MasterExercise } from "../../../../types/masterExercise";

export const gluteBridgeMarch: MasterExercise = {
  "version": 1,
  "id": "glute-bridge-march",
  "slug": "glute-bridge-march",
  "name": "Glute Bridge March",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Activation",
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
  "videoUrl": "https://www.youtube.com/watch?v=SEdqd1n0cvg",
  "setup": [
    "Set up for Glute Bridge March with stable base"
  ],
  "execution": [
    "Execute Glute Bridge March with control and full intent"
  ],
  "coachingCues": [
    "Level hips during march",
    "Drive through heel",
    "Pause each step"
  ],
  "commonMistakes": [
    "Hyperextending lumbar",
    "Hips dropping on march",
    "Rushing tempo"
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
      "swapTo": "miniband-glute-bridge"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "single-leg-glute-bridge"
  ],
  "regressions": [
    "miniband-glute-bridge"
  ],
  "alternatives": [
    "hip-thrust-machine",
    "glute-bridge"
  ],
  "prerequisites": [
    "Bilateral bridge standard"
  ]
} as MasterExercise;
