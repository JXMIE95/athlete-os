import type { MasterExercise } from "../../../../types/masterExercise";

export const bulgarianSplitSquat: MasterExercise = {
  "version": 1,
  "id": "bulgarian-split-squat",
  "slug": "bulgarian-split-squat",
  "name": "Bulgarian Split Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Split Squat",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "lunge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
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
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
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
  "videoUrl": "https://www.youtube.com/watch?v=2C-uNgKwPLE",
  "setup": [
    "Set up for Bulgarian Split Squat with stable base"
  ],
  "execution": [
    "Execute Bulgarian Split Squat with control and full intent"
  ],
  "coachingCues": [
    "Torso slight forward OK",
    "Front heel down",
    "Full ROM each side"
  ],
  "commonMistakes": [
    "Back leg driving",
    "Knee valgus",
    "Cutting range short"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "dumbbell-split-squat"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "rear-foot-elevated-split-squat"
  ],
  "regressions": [
    "dumbbell-split-squat"
  ],
  "alternatives": [
    "atg-split-squat",
    "single-leg-rdl"
  ],
  "prerequisites": [
    "RFESS standard"
  ]
} as MasterExercise;
