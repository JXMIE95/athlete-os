import type { MasterExercise } from "../../../../types/masterExercise";

export const zPress: MasterExercise = {
  "version": 1,
  "id": "z-press",
  "slug": "z-press",
  "name": "Z-Press",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "coordination"
  ],
  "transferScore": 69,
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
  "fatigueCost": 85,
  "recoveryCost": 72,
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
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=7vhuahWr6Lc",
  "setup": [
    "Set up for Z-Press with stable base"
  ],
  "execution": [
    "Execute Z-Press with control and full intent"
  ],
  "coachingCues": [
    "Legs straight seated",
    "No lean back",
    "Strict press"
  ],
  "commonMistakes": [
    "Leaning back",
    "Rounding lumbar",
    "Legs bending"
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
      "swapTo": "landmine-press"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "overhead-press"
  ],
  "regressions": [
    "landmine-press"
  ],
  "alternatives": [
    "svend-press",
    "pike-push-up"
  ],
  "prerequisites": [
    "Seated press mobility"
  ]
} as MasterExercise;
