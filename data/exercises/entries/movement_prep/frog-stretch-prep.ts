import type { MasterExercise } from "../../../../types/masterExercise";

export const frogStretchPrep: MasterExercise = {
  "version": 1,
  "id": "frog-stretch-prep",
  "slug": "frog-stretch-prep",
  "name": "Frog Stretch Prep",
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Frog Stretch Prep with stable base"
  ],
  "execution": [
    "Execute Frog Stretch Prep with control and full intent"
  ],
  "coachingCues": [
    "Wide knees with feet out",
    "Rock hips back slowly",
    "Short holds"
  ],
  "commonMistakes": [
    "Knee pain inside line",
    "Lumbar sagging",
    "Long holds before control"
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
      "swapTo": "deep-squat-hold"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "cossack-squat"
  ],
  "regressions": [
    "deep-squat-hold"
  ],
  "alternatives": [
    "pigeon-prep-stretch",
    "90-90-hip-switch"
  ],
  "prerequisites": [
    "Knee flexion tolerance"
  ]
} as MasterExercise;
