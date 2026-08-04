import type { MasterExercise } from "../../../../types/masterExercise";

export const overheadCarry: MasterExercise = {
  "version": 1,
  "id": "overhead-carry",
  "slug": "overhead-carry",
  "name": "Overhead Carry",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Carry",
  "category": "accessory",
  "equipment": [
    "dumbbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "work_capacity",
    "stability"
  ],
  "transferScore": 85,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "core",
    "shoulders"
  ],
  "secondaryMuscles": [
    "glutes",
    "back"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "shoulder": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 60,
  "recoveryCost": 51,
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
    "develop_lower_force",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=0bWRPC49-KI",
  "setup": [
    "Set up for Overhead Carry with stable base"
  ],
  "execution": [
    "Execute Overhead Carry with control and full intent"
  ],
  "coachingCues": [
    "Lockout stacked over mid-foot",
    "Ribs down glutes on",
    "Short controlled steps"
  ],
  "commonMistakes": [
    "Ribs flaring",
    "Arms drifting forward",
    "Walking too fast early"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "front-rack-carry"
    }
  ],
  "loadModifiers": [
    "No dumbbells: use bodyweight carry regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "yoke-carry"
  ],
  "regressions": [
    "front-rack-carry"
  ],
  "alternatives": [
    "overhead-carry",
    "farmer-carry"
  ],
  "prerequisites": [
    "Front rack carry standard"
  ]
} as MasterExercise;
