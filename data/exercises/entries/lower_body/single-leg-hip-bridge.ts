import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegHipBridge: MasterExercise = {
  "version": 1,
  "id": "single-leg-hip-bridge",
  "slug": "single-leg-hip-bridge",
  "name": "Single-Leg Hip Bridge",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Hinge",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 55,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 25,
  "recoveryCost": 20,
  "difficulty": 2,
  "blueprints": [
    "athletic-foundation",
    "strength",
    "hypertrophy",
    "hybrid",
    "performance",
    "running",
    "hyrox",
    "fat-loss",
    "longevity"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=SEdqd1n0cvg",
  "setup": [
    "Set up for Single-Leg Hip Bridge with stable base"
  ],
  "execution": [
    "Execute Single-Leg Hip Bridge with control and full intent"
  ],
  "coachingCues": [
    "Controlled tempo",
    "Full range of motion",
    "Brace core"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Loss of position"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "hip"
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
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "single-leg-hip-thrust",
    "barbell-hip-thrust"
  ],
  "regressions": [
    "glute-bridge"
  ],
  "alternatives": [
    "single-leg-rdl",
    "frog-pump"
  ],
  "prerequisites": [
    "Bilateral glute bridge"
  ]
} as MasterExercise;
