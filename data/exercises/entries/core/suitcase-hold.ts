import type { MasterExercise } from "../../../../types/masterExercise";

export const suitcaseHold: MasterExercise = {
  "version": 1,
  "id": "suitcase-hold",
  "slug": "suitcase-hold",
  "name": "Suitcase Hold",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Lateral Flexion",
  "category": "accessory",
  "equipment": [
    "dumbbell",
    "kettlebell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_lateral_flexion",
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
    "glutes"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 25,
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
  "videoUrl": "https://www.youtube.com/watch?v=K2VljzCC16g",
  "setup": [
    "Set up for Suitcase Hold with stable base"
  ],
  "execution": [
    "Execute Suitcase Hold with control and full intent"
  ],
  "coachingCues": [
    "Own anti_lateral_flexion position before adding load",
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
    "suitcase-carry"
  ],
  "regressions": [
    "side-plank"
  ],
  "alternatives": [
    "pallof-press"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
