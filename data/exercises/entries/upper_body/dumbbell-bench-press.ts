import type { MasterExercise } from "../../../../types/masterExercise";

export const dumbbellBenchPress: MasterExercise = {
  "version": 1,
  "id": "dumbbell-bench-press",
  "slug": "dumbbell-bench-press",
  "name": "Dumbbell Bench Press",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Push",
  "category": "strength",
  "equipment": [
    "dumbbell"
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
  "videoUrl": "https://www.youtube.com/watch?v=gRVjAtPip0Y",
  "setup": [
    "Set up for Dumbbell Bench Press with stable base"
  ],
  "execution": [
    "Execute Dumbbell Bench Press with control and full intent"
  ],
  "coachingCues": [
    "DBs neutral or slight angle",
    "Full ROM",
    "Control bottom"
  ],
  "commonMistakes": [
    "DBs drifting",
    "Asymmetric press",
    "Over-arching"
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
      "swapTo": "floor-press"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "bench-press"
  ],
  "regressions": [
    "floor-press"
  ],
  "alternatives": [
    "incline-bench-press",
    "svend-press"
  ],
  "prerequisites": [
    "Bench or floor press base"
  ]
} as MasterExercise;
