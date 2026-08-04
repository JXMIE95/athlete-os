import type { MasterExercise } from "../../../../types/masterExercise";

export const kbFrontRackMarch: MasterExercise = {
  "version": 1,
  "id": "kb-front-rack-march",
  "slug": "kb-front-rack-march",
  "name": "KB Front Rack March",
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
    "develop_lower_force",
    "improve_skill"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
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
    "shoulders"
  ],
  "jointStress": {
    "lowerBack": "low",
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 32,
  "recoveryCost": 22,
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
    "develop_lower_force",
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=MeIiIdhvXT4",
  "setup": [
    "Set up for KB Front Rack March with stable base"
  ],
  "execution": [
    "Execute KB Front Rack March with control and full intent"
  ],
  "coachingCues": [
    "Bell in rack",
    "March slow",
    "Breathe behind brace"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "wrist",
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "front-rack-carry",
    "zercher-carry"
  ],
  "regressions": [
    "rack-march",
    "goblet-squat"
  ],
  "alternatives": [
    "rack-march",
    "front-rack-carry"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
