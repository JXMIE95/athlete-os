import type { MasterExercise } from "../../../../types/masterExercise";

export const crossBodyStretch: MasterExercise = {
  "version": 1,
  "id": "cross-body-stretch",
  "slug": "cross-body-stretch",
  "name": "Cross-Body Shoulder Stretch",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Shoulder Mobility",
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
    "back"
  ],
  "jointStress": {
    "shoulder": "low",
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
    "Set up for Cross-Body Shoulder Stretch with stable base"
  ],
  "execution": [
    "Execute Cross-Body Shoulder Stretch with control and full intent"
  ],
  "coachingCues": [
    "Pull arm across chest",
    "Keep shoulder down",
    "30s hold"
  ],
  "commonMistakes": [
    "Shrugging",
    "Rotating trunk",
    "Forcing painful ROM"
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
      "swapTo": "band-external-rotation"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "sleeper-stretch"
  ],
  "regressions": [
    "band-external-rotation"
  ],
  "alternatives": [
    "face-pull",
    "wall-slide"
  ],
  "prerequisites": [
    "Pain-free horizontal adduction"
  ]
} as MasterExercise;
