import type { MasterExercise } from "../../../../types/masterExercise";

export const stirThePot: MasterExercise = {
  "version": 1,
  "id": "stir-the-pot",
  "slug": "stir-the-pot",
  "name": "Stir the Pot",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Extension",
  "category": "accessory",
  "equipment": [
    "barbell",
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_extension",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "stability",
  "secondaryQualities": [],
  "transferScore": 80,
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
    "glutes",
    "shoulders"
  ],
  "jointStress": {
    "lowerBack": "low",
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 30,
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
    "develop_lower_force",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=6TKktamzq4o",
  "setup": [
    "Set up for Stir the Pot with stable base"
  ],
  "execution": [
    "Execute Stir the Pot with control and full intent"
  ],
  "coachingCues": [
    "Forearms on ball or sliders",
    "Small controlled circles",
    "Hips stay stacked"
  ],
  "commonMistakes": [
    "Hips shifting side to side",
    "Circles too large",
    "Losing plank position"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "incline-plank"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or band alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "barbell-rollout"
  ],
  "regressions": [
    "incline-plank"
  ],
  "alternatives": [
    "plank",
    "incline-plank"
  ],
  "prerequisites": [
    "Incline plank standard"
  ]
} as MasterExercise;
