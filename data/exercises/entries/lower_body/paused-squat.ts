import type { MasterExercise } from "../../../../types/masterExercise";

export const pausedSquat: MasterExercise = {
  "version": 1,
  "id": "paused-squat",
  "slug": "paused-squat",
  "name": "Paused Back Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Back Squat",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 78,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [
    "ankle dorsiflexion",
    "hip flexion"
  ],
  "fatigueCost": 55,
  "recoveryCost": 47,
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
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=rrJIyZGlK8c",
  "setup": [
    "Set up for Paused Back Squat with stable base"
  ],
  "execution": [
    "Execute Paused Back Squat with control and full intent"
  ],
  "coachingCues": [
    "Pause 2 sec at bottom",
    "Stay tight in hole",
    "Drive evenly"
  ],
  "commonMistakes": [
    "Softening in pause",
    "Rocking forward",
    "Bouncing out"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "high-bar-squat"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "tempo-back-squat"
  ],
  "regressions": [
    "high-bar-squat"
  ],
  "alternatives": [
    "pin-squat",
    "anderson-squat"
  ],
  "prerequisites": [
    "Back squat control"
  ]
} as MasterExercise;
