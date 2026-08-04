import type { MasterExercise } from "../../../../types/masterExercise";

export const standingHipFlexorMarch: MasterExercise = {
  "version": 1,
  "id": "standing-hip-flexor-march",
  "slug": "standing-hip-flexor-march",
  "name": "Standing Hip Flexor March",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Hip Flexor",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "mobility",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 76,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "hip_flexors"
  ],
  "secondaryMuscles": [
    "glutes",
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 18,
  "recoveryCost": 15,
  "difficulty": 3,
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
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Standing Hip Flexor March with stable base"
  ],
  "execution": [
    "Execute Standing Hip Flexor March with control and full intent"
  ],
  "coachingCues": [
    "Tall posture",
    "Drive knee without leaning back",
    "Pause at top"
  ],
  "commonMistakes": [
    "Extension through lumbar",
    "Rotating pelvis",
    "No pause at top"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "hip"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "couch-stretch-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "hip-flexor-band-activation"
  ],
  "regressions": [
    "couch-stretch-prep"
  ],
  "alternatives": [
    "half-kneeling-hip-flexor-mob",
    "single-leg-balance"
  ],
  "prerequisites": [
    "Couch stretch prep standard"
  ]
} as MasterExercise;
