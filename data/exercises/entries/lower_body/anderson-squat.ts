import type { MasterExercise } from "../../../../types/masterExercise";

export const andersonSquat: MasterExercise = {
  "version": 1,
  "id": "anderson-squat",
  "slug": "anderson-squat",
  "name": "Anderson Squat",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 75,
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
  "fatigueCost": 85,
  "recoveryCost": 72,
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
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=rrJIyZGlK8c",
  "setup": [
    "Set up for Anderson Squat with stable base"
  ],
  "execution": [
    "Execute Anderson Squat with control and full intent"
  ],
  "coachingCues": [
    "Start from dead stop at bottom",
    "No stretch reflex",
    "Vertical drive"
  ],
  "commonMistakes": [
    "Hips shooting up first",
    "Bar drifting forward",
    "Partial range only"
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
      "swapTo": "paused-squat"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pin-squat"
  ],
  "regressions": [
    "paused-squat"
  ],
  "alternatives": [
    "high-bar-squat",
    "conventional-deadlift"
  ],
  "prerequisites": [
    "Paused squat from pins"
  ]
} as MasterExercise;
