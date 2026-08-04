import type { MasterExercise } from "../../../../types/masterExercise";

export const barbellRollout: MasterExercise = {
  "version": 1,
  "id": "barbell-rollout",
  "slug": "barbell-rollout",
  "name": "Barbell Rollout",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Extension",
  "category": "accessory",
  "equipment": [
    "barbell"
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
    "lowerBack": "moderate",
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
    "Set up for Barbell Rollout with stable base"
  ],
  "execution": [
    "Execute Barbell Rollout with control and full intent"
  ],
  "coachingCues": [
    "Roll out only as far as stack holds",
    "Glutes engaged throughout",
    "Pull back with lats and abs"
  ],
  "commonMistakes": [
    "Leading with hips sagging",
    "Rolling too far early",
    "Bending arms on rollout"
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
      "swapTo": "stir-the-pot"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or band alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "standing-rollout"
  ],
  "regressions": [
    "stir-the-pot"
  ],
  "alternatives": [
    "plank",
    "stir-the-pot"
  ],
  "prerequisites": [
    "Stir the pot standard"
  ]
} as MasterExercise;
