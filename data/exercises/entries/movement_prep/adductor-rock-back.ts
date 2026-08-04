import type { MasterExercise } from "../../../../types/masterExercise";

export const adductorRockBack: MasterExercise = {
  "version": 1,
  "id": "adductor-rock-back",
  "slug": "adductor-rock-back",
  "name": "Adductor Rock Back",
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
    "Set up for Adductor Rock Back with stable base"
  ],
  "execution": [
    "Execute Adductor Rock Back with control and full intent"
  ],
  "coachingCues": [
    "Rock hips back and forth",
    "Keep spine neutral",
    "Feel inner thigh load"
  ],
  "commonMistakes": [
    "Rounding spine",
    "Knee valgus",
    "Too wide too soon"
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
      "swapTo": "cossack-squat"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "frog-stretch-prep"
  ],
  "regressions": [
    "cossack-squat"
  ],
  "alternatives": [
    "lateral-lunge-prep",
    "frog-stretch-prep"
  ],
  "prerequisites": [
    "Half-kneeling wide stance"
  ]
} as MasterExercise;
