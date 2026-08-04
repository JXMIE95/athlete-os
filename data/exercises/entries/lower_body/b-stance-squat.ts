import type { MasterExercise } from "../../../../types/masterExercise";

export const bStanceSquat: MasterExercise = {
  "version": 1,
  "id": "b-stance-squat",
  "slug": "b-stance-squat",
  "name": "B-Stance Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Single Leg",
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
    "hamstrings"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "low"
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
    "Set up for B-Stance Squat with stable base"
  ],
  "execution": [
    "Execute B-Stance Squat with control and full intent"
  ],
  "coachingCues": [
    "Minor back foot assist",
    "Load on front leg",
    "Same depth both sides"
  ],
  "commonMistakes": [
    "Back leg taking load",
    "Stance too narrow",
    "Rotating hips"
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
      "swapTo": "goblet-squat"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "split-squat"
  ],
  "regressions": [
    "goblet-squat"
  ],
  "alternatives": [
    "b-stance-rdl",
    "single-leg-rdl"
  ],
  "prerequisites": [
    "Bilateral squat base"
  ]
} as MasterExercise;
