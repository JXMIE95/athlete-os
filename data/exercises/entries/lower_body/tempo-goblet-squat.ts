import type { MasterExercise } from "../../../../types/masterExercise";

export const tempoGobletSquat: MasterExercise = {
  "version": 1,
  "id": "tempo-goblet-squat",
  "slug": "tempo-goblet-squat",
  "name": "Tempo Goblet Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Goblet",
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
  "videoUrl": "https://www.youtube.com/watch?v=MeIiIdhvXT4",
  "setup": [
    "Set up for Tempo Goblet Squat with stable base"
  ],
  "execution": [
    "Execute Tempo Goblet Squat with control and full intent"
  ],
  "coachingCues": [
    "Slow 3 sec descent",
    "Pause briefly at bottom",
    "Smooth ascent"
  ],
  "commonMistakes": [
    "Using bounce",
    "Elbows drop on slow reps",
    "Bell drifting away"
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
      "swapTo": "goblet-squat"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "goblet-pause-squat"
  ],
  "regressions": [
    "goblet-squat"
  ],
  "alternatives": [
    "heel-elevated-goblet-squat",
    "front-squat"
  ],
  "prerequisites": [
    "Goblet squat control"
  ]
} as MasterExercise;
