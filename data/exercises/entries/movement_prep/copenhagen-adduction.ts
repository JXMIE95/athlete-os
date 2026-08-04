import type { MasterExercise } from "../../../../types/masterExercise";

export const copenhagenAdduction: MasterExercise = {
  "version": 1,
  "id": "copenhagen-adduction",
  "slug": "copenhagen-adduction",
  "name": "Copenhagen Adduction",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Tendon",
  "category": "warmup",
  "equipment": [
    "bodyweight",
    "box"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "stability",
    "balance"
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
    "quads"
  ],
  "secondaryMuscles": [
    "glutes",
    "core"
  ],
  "jointStress": {
    "ankle": "moderate",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "ankle dorsiflexion",
    "hip flexion"
  ],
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
    "general"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=3igyh6eqGvc",
  "setup": [
    "Set up for Copenhagen Adduction with stable base"
  ],
  "execution": [
    "Execute Copenhagen Adduction with control and full intent"
  ],
  "coachingCues": [
    "Top leg on bench",
    "Lift hips level",
    "Squeeze adductors at top"
  ],
  "commonMistakes": [
    "Hips dropping",
    "Top hip rolling open",
    "Painful groin forcing"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "spanish-squat"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "copenhagen-eccentric"
  ],
  "regressions": [
    "spanish-squat"
  ],
  "alternatives": [
    "copenhagen-plank",
    "side-plank"
  ],
  "prerequisites": [
    "Side plank adductor base"
  ]
} as MasterExercise;
