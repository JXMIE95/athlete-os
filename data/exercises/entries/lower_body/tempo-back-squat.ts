import type { MasterExercise } from "../../../../types/masterExercise";

export const tempoBackSquat: MasterExercise = {
  "version": 1,
  "id": "tempo-back-squat",
  "slug": "tempo-back-squat",
  "name": "Tempo Back Squat",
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
    "Set up for Tempo Back Squat with stable base"
  ],
  "execution": [
    "Execute Tempo Back Squat with control and full intent"
  ],
  "coachingCues": [
    "Controlled 3 sec down",
    "No dive bombing",
    "Maintain brace"
  ],
  "commonMistakes": [
    "Eccentric collapse",
    "Losing position mid-rep",
    "Cutting depth"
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
    "paused-squat"
  ],
  "regressions": [
    "high-bar-squat"
  ],
  "alternatives": [
    "low-bar-squat",
    "goblet-squat"
  ],
  "prerequisites": [
    "Back squat standard"
  ]
} as MasterExercise;
