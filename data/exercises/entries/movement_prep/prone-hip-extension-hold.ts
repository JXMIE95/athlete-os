import type { MasterExercise } from "../../../../types/masterExercise";

export const proneHipExtensionHold: MasterExercise = {
  "version": 1,
  "id": "prone-hip-extension-hold",
  "slug": "prone-hip-extension-hold",
  "name": "Prone Hip Extension Hold",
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
  "videoUrl": "https://www.youtube.com/watch?v=oaLJzu2UpRQ",
  "setup": [
    "Set up for Prone Hip Extension Hold with stable base"
  ],
  "execution": [
    "Execute Prone Hip Extension Hold with control and full intent"
  ],
  "coachingCues": [
    "Heel to ceiling not back",
    "Glute squeeze 2-3s",
    "Pelvis stays level"
  ],
  "commonMistakes": [
    "Lumbar extension substitute",
    "Leg too high",
    "Rushing reps"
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
      "swapTo": "bird-dog"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "quadruped-hip-extension"
  ],
  "regressions": [
    "bird-dog"
  ],
  "alternatives": [
    "glute-bridge",
    "reverse-hyper"
  ],
  "prerequisites": [
    "Prone tolerance"
  ]
} as MasterExercise;
