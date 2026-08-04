import type { MasterExercise } from "../../../../types/masterExercise";

export const dragonFlag: MasterExercise = {
  "version": 1,
  "id": "dragon-flag",
  "slug": "dragon-flag",
  "name": "Dragon Flag",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti Extension",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_extension",
  "movementIntent": [
    "develop_lower_force"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [],
  "transferScore": 52,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "quads"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 80,
  "recoveryCost": 60,
  "difficulty": 5,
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
  "videoUrl": "https://www.youtube.com/watch?v=rqiTPdK1c_I",
  "setup": [
    "Set up for Dragon Flag with stable base"
  ],
  "execution": [
    "Execute Dragon Flag with control and full intent"
  ],
  "coachingCues": [
    "Own anti_extension position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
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
      "swapTo": "weighted-plank"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "weighted-plank"
  ],
  "regressions": [
    "weighted-plank"
  ],
  "alternatives": [
    "ab-wheel-rollout"
  ],
  "prerequisites": [
    "Ab wheel rollout"
  ]
} as MasterExercise;
