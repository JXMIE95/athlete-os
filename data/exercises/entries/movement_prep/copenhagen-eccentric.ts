import type { MasterExercise } from "../../../../types/masterExercise";

export const copenhagenEccentric: MasterExercise = {
  "version": 1,
  "id": "copenhagen-eccentric",
  "slug": "copenhagen-eccentric",
  "name": "Copenhagen Eccentric",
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
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Set up for Copenhagen Eccentric with stable base"
  ],
  "execution": [
    "Execute Copenhagen Eccentric with control and full intent"
  ],
  "coachingCues": [
    "Slow 3-5 sec lowering",
    "Control through full range",
    "Use assistance on way up"
  ],
  "commonMistakes": [
    "Dropping uncontrolled",
    "Range before strength",
    "Groin pain ignored"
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
      "swapTo": "copenhagen-adduction"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "copenhagen-adduction"
  ],
  "regressions": [
    "copenhagen-adduction"
  ],
  "alternatives": [
    "copenhagen-adduction",
    "copenhagen-plank"
  ],
  "prerequisites": [
    "Copenhagen adduction standard"
  ]
} as MasterExercise;
