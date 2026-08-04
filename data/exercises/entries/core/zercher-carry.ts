import type { MasterExercise } from "../../../../types/masterExercise";

export const zercherCarry: MasterExercise = {
  "version": 1,
  "id": "zercher-carry",
  "slug": "zercher-carry",
  "name": "Zercher Carry",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Core",
  "category": "accessory",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_lower_force",
    "develop_capacity"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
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
    "core",
    "quads"
  ],
  "secondaryMuscles": [
    "glutes",
    "back"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "knee": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 58,
  "recoveryCost": 48,
  "difficulty": 4,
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
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=0bWRPC49-KI",
  "setup": [
    "Set up for Zercher Carry with stable base"
  ],
  "execution": [
    "Execute Zercher Carry with control and full intent"
  ],
  "coachingCues": [
    "Bar in elbow crooks",
    "Stay upright",
    "Short steps"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "elbow",
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "yoke-carry",
    "front-rack-carry"
  ],
  "regressions": [
    "front-rack-carry",
    "goblet-squat"
  ],
  "alternatives": [
    "front-rack-carry",
    "zercher-squat"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
