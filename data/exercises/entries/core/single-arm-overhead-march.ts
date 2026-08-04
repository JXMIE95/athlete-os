import type { MasterExercise } from "../../../../types/masterExercise";

export const singleArmOverheadMarch: MasterExercise = {
  "version": 1,
  "id": "single-arm-overhead-march",
  "slug": "single-arm-overhead-march",
  "name": "Single-Arm Overhead March",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Core",
  "category": "accessory",
  "equipment": [
    "dumbbell",
    "kettlebell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_upper_force",
    "improve_skill"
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
    "hip_flexors",
    "glutes"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 38,
  "recoveryCost": 28,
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
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=7vhuahWr6Lc",
  "setup": [
    "Set up for Single-Arm Overhead March with stable base"
  ],
  "execution": [
    "Execute Single-Arm Overhead March with control and full intent"
  ],
  "coachingCues": [
    "Lock out overhead",
    "Slow march",
    "Ribs down"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "overhead-carry",
    "waiter-carry"
  ],
  "regressions": [
    "rack-march",
    "landmine-press"
  ],
  "alternatives": [
    "waiter-carry",
    "overhead-carry"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
