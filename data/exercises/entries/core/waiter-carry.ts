import type { MasterExercise } from "../../../../types/masterExercise";

export const waiterCarry: MasterExercise = {
  "version": 1,
  "id": "waiter-carry",
  "slug": "waiter-carry",
  "name": "Waiter Carry",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Core",
  "category": "accessory",
  "equipment": [
    "kettlebell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_upper_force",
    "develop_capacity"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "work_capacity",
    "stability"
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
    "shoulders",
    "core"
  ],
  "secondaryMuscles": [
    "triceps"
  ],
  "jointStress": {
    "shoulder": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 48,
  "recoveryCost": 38,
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
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=7vhuahWr6Lc",
  "setup": [
    "Set up for Waiter Carry with stable base"
  ],
  "execution": [
    "Execute Waiter Carry with control and full intent"
  ],
  "coachingCues": [
    "Bell upside down",
    "Elbow locked",
    "Stay tall"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "wrist"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "overhead-carry",
    "front-rack-carry"
  ],
  "regressions": [
    "suitcase-carry",
    "rack-march"
  ],
  "alternatives": [
    "overhead-carry",
    "single-arm-overhead-march"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
