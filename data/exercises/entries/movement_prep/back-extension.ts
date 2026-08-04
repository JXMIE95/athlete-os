import type { MasterExercise } from "../../../../types/masterExercise";

export const backExtension: MasterExercise = {
  "version": 1,
  "id": "back-extension",
  "slug": "back-extension",
  "name": "Back Extension",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Posterior Chain",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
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
    "hamstrings",
    "glutes"
  ],
  "secondaryMuscles": [
    "back",
    "core"
  ],
  "jointStress": {
    "lowerBack": "low",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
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
  "videoUrl": "https://www.youtube.com/watch?v=SEdqd1n0cvg",
  "setup": [
    "Set up for Back Extension with stable base"
  ],
  "execution": [
    "Execute Back Extension with control and full intent"
  ],
  "coachingCues": [
    "Hinge at hips not lumbar",
    "Squeeze glutes at top",
    "Neutral neck"
  ],
  "commonMistakes": [
    "Hyperextending at top",
    "Using momentum",
    "Rounding on descent"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "knee"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "glute-bridge"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "reverse-hyper"
  ],
  "regressions": [
    "glute-bridge"
  ],
  "alternatives": [
    "good-morning",
    "hip-hinge-dowel"
  ],
  "prerequisites": [
    "Glute bridge and hinge awareness"
  ]
} as MasterExercise;
