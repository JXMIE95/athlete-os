import type { MasterExercise } from "../../../../types/masterExercise";

export const figureFourGluteStretch: MasterExercise = {
  "version": 1,
  "id": "figure-four-glute-stretch",
  "slug": "figure-four-glute-stretch",
  "name": "Figure-Four Glute Stretch",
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
  "videoUrl": "https://www.youtube.com/watch?v=SEdqd1n0cvg",
  "setup": [
    "Set up for Figure-Four Glute Stretch with stable base"
  ],
  "execution": [
    "Execute Figure-Four Glute Stretch with control and full intent"
  ],
  "coachingCues": [
    "Ankle on opposite knee",
    "Pull thigh toward chest",
    "Keep back flat"
  ],
  "commonMistakes": [
    "Lumbar lifting",
    "Aggressive knee pull",
    "Sciatic symptoms ignored"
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
      "swapTo": "lacrosse-ball-piriformis"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "pigeon-prep-stretch"
  ],
  "regressions": [
    "lacrosse-ball-piriformis"
  ],
  "alternatives": [
    "lying-hip-rotation",
    "glute-bridge"
  ],
  "prerequisites": [
    "Supine or standing support"
  ]
} as MasterExercise;
