import type { MasterExercise } from "../../../../types/masterExercise";

export const halfKneelingPallof: MasterExercise = {
  "version": 1,
  "id": "half-kneeling-pallof",
  "slug": "half-kneeling-pallof",
  "name": "Half-Kneeling Pallof Press",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Rotation",
  "category": "accessory",
  "equipment": [
    "cable"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_rotate",
  "movementIntent": [
    "develop_lower_force"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "strength",
  "secondaryQualities": [],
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
    "core"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 26,
  "recoveryCost": 16,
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
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Set up for Half-Kneeling Pallof Press with stable base"
  ],
  "execution": [
    "Execute Half-Kneeling Pallof Press with control and full intent"
  ],
  "coachingCues": [
    "Own anti_rotate position before adding load",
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
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "pallof-press"
  ],
  "regressions": [
    "band-pallof-press"
  ],
  "alternatives": [
    "half-kneeling-chop"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
