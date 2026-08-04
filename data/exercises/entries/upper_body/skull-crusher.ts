import type { MasterExercise } from "../../../../types/masterExercise";

export const skullCrusher: MasterExercise = {
  "version": 1,
  "id": "skull-crusher",
  "slug": "skull-crusher",
  "name": "Skull Crusher",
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
  "videoUrl": "https://www.youtube.com/watch?v=gRVjAtPip0Y",
  "setup": [
    "Set up for Skull Crusher with stable base"
  ],
  "execution": [
    "Execute Skull Crusher with control and full intent"
  ],
  "coachingCues": [
    "Elbows fixed",
    "Lower to forehead or behind",
    "Extend without flare"
  ],
  "commonMistakes": [
    "Elbows flaring",
    "Bar to face crash",
    "Using lats to cheat"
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
      "swapTo": "tricep-pushdown"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "close-grip-bench"
  ],
  "regressions": [
    "tricep-pushdown"
  ],
  "alternatives": [
    "floor-press",
    "bench-press"
  ],
  "prerequisites": [
    "Pushdown or bench base"
  ]
} as MasterExercise;
