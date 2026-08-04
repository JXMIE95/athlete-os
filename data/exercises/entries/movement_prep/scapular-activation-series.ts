import type { MasterExercise } from "../../../../types/masterExercise";

export const scapularActivationSeries: MasterExercise = {
  "version": 1,
  "id": "scapular-activation-series",
  "slug": "scapular-activation-series",
  "name": "Scapular Activation Series",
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
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Scapular Activation Series with stable base"
  ],
  "execution": [
    "Execute Scapular Activation Series with control and full intent"
  ],
  "coachingCues": [
    "Protract, retract, elevate with control",
    "Low fatigue sets",
    "Neck relaxed"
  ],
  "commonMistakes": [
    "Shrugging throughout",
    "Bending elbows on protraction",
    "Too much load too soon"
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
      "swapTo": "wall-slide"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "scap-push-up"
  ],
  "regressions": [
    "wall-slide"
  ],
  "alternatives": [
    "band-pull-apart",
    "ytw"
  ],
  "prerequisites": [
    "Pain-free shoulder elevation"
  ]
} as MasterExercise;
