import type { MasterExercise } from "../../../../types/masterExercise";

export const highBarSquat: MasterExercise = {
  "version": 1,
  "id": "high-bar-squat",
  "slug": "high-bar-squat",
  "name": "High-Bar Back Squat",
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
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 89,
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
  "fatigueCost": 75,
  "recoveryCost": 64,
  "difficulty": 4,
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=rrJIyZGlK8c",
  "setup": [
    "Set feet shoulder-width; brace before descending into High-Bar Back Squat",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Bar high on traps",
    "Torso relatively upright",
    "Break at hips and knees"
  ],
  "commonMistakes": [
    "Good morning squat",
    "Knees caving",
    "Heels rising"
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
      "swapTo": "front-squat"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "low-bar-squat"
  ],
  "regressions": [
    "front-squat"
  ],
  "alternatives": [
    "safety-bar-squat",
    "paused-squat"
  ],
  "prerequisites": [
    "Goblet or front squat base"
  ],
  "assessmentProtocol": [
    "Screen: Goblet or front squat base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: front-squat if form breaks"
  ]
} as MasterExercise;
