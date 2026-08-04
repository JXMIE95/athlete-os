import type { MasterExercise } from "../../../../types/masterExercise";

export const footIntrinsicRaise: MasterExercise = {
  "version": 1,
  "id": "foot-intrinsic-raise",
  "slug": "foot-intrinsic-raise",
  "name": "Foot Intrinsic Raise",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Foot",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 71,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "calves"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 15,
  "recoveryCost": 13,
  "difficulty": 2,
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
    "Set up for Foot Intrinsic Raise with stable base"
  ],
  "execution": [
    "Execute Foot Intrinsic Raise with control and full intent"
  ],
  "coachingCues": [
    "Doming arch without curling toes",
    "Heel and ball stay down",
    "Low reps high quality"
  ],
  "commonMistakes": [
    "Toe clawing floor",
    "Cramping without rest",
    "Painful plantar forcing"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "ankle",
      "action": "swap",
      "severity": 4,
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "short-foot-drill"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "toe-yoga",
    "tibialis-raise"
  ],
  "prerequisites": [
    "Barefoot standing tolerance"
  ]
} as MasterExercise;
