import type { MasterExercise } from "../../../../types/masterExercise";

export const tricepPushdown: MasterExercise = {
  "version": 1,
  "id": "tricep-pushdown",
  "slug": "tricep-pushdown",
  "name": "Tricep Pushdown",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Push",
  "category": "strength",
  "equipment": [
    "cable"
  ],
  "primaryGoal": "strength",
  "movementPattern": "push",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "coordination"
  ],
  "transferScore": 72,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "triceps",
    "chest"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 55,
  "recoveryCost": 47,
  "difficulty": 3,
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
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=-Mbr55h3BeQ",
  "setup": [
    "Set up for Tricep Pushdown with stable base"
  ],
  "execution": [
    "Execute Tricep Pushdown with control and full intent"
  ],
  "coachingCues": [
    "Elbows pinned",
    "Full extension",
    "Control return"
  ],
  "commonMistakes": [
    "Elbows drifting",
    "Swinging torso",
    "Partial reps"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "push-up"
    }
  ],
  "loadModifiers": [
    "No cable: use band or dumbbell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "close-grip-bench"
  ],
  "regressions": [
    "push-up"
  ],
  "alternatives": [
    "skull-crusher",
    "dips"
  ],
  "prerequisites": [
    "Elbow extension tolerance"
  ]
} as MasterExercise;
