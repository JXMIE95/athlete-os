import type { MasterExercise } from "../../../../types/masterExercise";

export const standingRollout: MasterExercise = {
  "version": 1,
  "id": "standing-rollout",
  "slug": "standing-rollout",
  "name": "Standing Rollout",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "stability",
  "secondaryQualities": [],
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
  "videoUrl": "https://www.youtube.com/watch?v=6TKktamzq4o",
  "setup": [
    "Set up for Standing Rollout with stable base"
  ],
  "execution": [
    "Execute Standing Rollout with control and full intent"
  ],
  "coachingCues": [
    "Small range first",
    "Full body line maintained",
    "Control eccentric return"
  ],
  "commonMistakes": [
    "Hips diving forward",
    "Rolling from low back",
    "Too much range before control"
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
      "swapTo": "barbell-rollout"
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
    "barbell-rollout"
  ],
  "alternatives": [
    "barbell-rollout",
    "hollow-hold"
  ],
  "prerequisites": [
    "Barbell rollout standard"
  ]
} as MasterExercise;
