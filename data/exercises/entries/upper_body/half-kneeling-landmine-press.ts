import type { MasterExercise } from "../../../../types/masterExercise";

export const halfKneelingLandminePress: MasterExercise = {
  "version": 1,
  "id": "half-kneeling-landmine-press",
  "slug": "half-kneeling-landmine-press",
  "name": "Half-Kneeling Landmine Press",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Push",
  "category": "strength",
  "equipment": [
    "barbell"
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
    "shoulders",
    "triceps"
  ],
  "secondaryMuscles": [
    "core"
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
    "Set up for Half-Kneeling Landmine Press with stable base"
  ],
  "execution": [
    "Execute Half-Kneeling Landmine Press with control and full intent"
  ],
  "coachingCues": [
    "Down knee under hip",
    "Press on angle",
    "Glute on back leg"
  ],
  "commonMistakes": [
    "Ribs flaring",
    "Leaning away",
    "Rushing lockout"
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
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "landmine-press"
  ],
  "regressions": [
    "push-up"
  ],
  "alternatives": [
    "overhead-press",
    "pike-push-up"
  ],
  "prerequisites": [
    "Half-kneeling stability"
  ]
} as MasterExercise;
