import type { MasterExercise } from "../../../../types/masterExercise";

export const plankShoulderTap: MasterExercise = {
  "version": 1,
  "id": "plank-shoulder-tap",
  "slug": "plank-shoulder-tap",
  "name": "Plank Shoulder Tap",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Rotation",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_rotate",
  "movementIntent": [
    "develop_lower_force"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "strength",
  "secondaryQualities": [],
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
    "core"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 28,
  "recoveryCost": 18,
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
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=6TKktamzq4o",
  "setup": [
    "Set up for Plank Shoulder Tap with stable base"
  ],
  "execution": [
    "Execute Plank Shoulder Tap with control and full intent"
  ],
  "coachingCues": [
    "Own anti_rotate position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "wrist"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "plank-to-push-up"
  ],
  "regressions": [
    "plank"
  ],
  "alternatives": [
    "bear-crawl"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
