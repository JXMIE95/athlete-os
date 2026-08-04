import type { MasterExercise } from "../../../../types/masterExercise";

export const ringMuscleUp: MasterExercise = {
  "version": 1,
  "id": "ring-muscle-up",
  "slug": "ring-muscle-up",
  "name": "Ring Muscle-Up",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Vertical Pull",
  "category": "strength",
  "equipment": [
    "rings"
  ],
  "primaryGoal": "skill",
  "movementPattern": "pull",
  "movementIntent": [
    "improve_skill",
    "develop_upper_force"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "skill",
  "secondaryQualities": [
    "robustness",
    "stability"
  ],
  "transferScore": 69,
  "programming": {
    "repRange": "10-30m or 3-8 reps",
    "setRange": "4-8",
    "tempo": "quality contacts",
    "rpe": "7-9",
    "rest": "full walk-back",
    "frequency": "2-4×/week"
  },
  "primaryMuscles": [
    "back",
    "chest"
  ],
  "secondaryMuscles": [
    "triceps",
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 70,
  "recoveryCost": 60,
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
    "improve_skill",
    "develop_upper_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=CAwf7n6Luuc",
  "setup": [
    "Set up for Ring Muscle-Up with stable base"
  ],
  "execution": [
    "Execute Ring Muscle-Up with control and full intent"
  ],
  "coachingCues": [
    "Own pull position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Shrugging instead of pulling",
    "Using momentum",
    "Incomplete range"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "elbow"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "muscle-up"
  ],
  "regressions": [
    "weighted-pull-up"
  ],
  "alternatives": [
    "ring-dips"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
