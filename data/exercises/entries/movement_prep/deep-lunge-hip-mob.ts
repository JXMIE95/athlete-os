import type { MasterExercise } from "../../../../types/masterExercise";

export const deepLungeHipMob: MasterExercise = {
  "version": 1,
  "id": "deep-lunge-hip-mob",
  "slug": "deep-lunge-hip-mob",
  "name": "Deep Lunge Hip Mobilization",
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
    "Set up for Deep Lunge Hip Mobilization with stable base"
  ],
  "execution": [
    "Execute Deep Lunge Hip Mobilization with control and full intent"
  ],
  "coachingCues": [
    "Squeeze glute on back leg",
    "Small pulses",
    "Ribs down"
  ],
  "commonMistakes": [
    "Front knee valgus",
    "Lumbar extension",
    "Static only no active"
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
      "swapTo": "half-kneeling-hip-flexor-mob"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "worlds-greatest-stretch"
  ],
  "regressions": [
    "half-kneeling-hip-flexor-mob"
  ],
  "alternatives": [
    "cossack-squat",
    "atg-split-squat"
  ],
  "prerequisites": [
    "Lunge pattern pain-free"
  ]
} as MasterExercise;
