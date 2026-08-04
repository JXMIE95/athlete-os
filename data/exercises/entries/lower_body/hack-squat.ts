import type { MasterExercise } from "../../../../types/masterExercise";

export const hackSquat: MasterExercise = {
  "version": 1,
  "id": "hack-squat",
  "slug": "hack-squat",
  "name": "Hack Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Squat",
  "category": "strength",
  "equipment": [
    "machine"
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
    "Set up for Hack Squat with stable base"
  ],
  "execution": [
    "Execute Hack Squat with control and full intent"
  ],
  "coachingCues": [
    "Feet slightly forward on platform",
    "Back flat on pad",
    "Control eccentric"
  ],
  "commonMistakes": [
    "Knees diving past toes aggressively",
    "Locking knees at top",
    "Short partial reps"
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
      "swapTo": "bodyweight-squat"
    }
  ],
  "loadModifiers": [
    "No machine: use barbell or dumbbell regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "goblet-squat"
  ],
  "regressions": [
    "bodyweight-squat"
  ],
  "alternatives": [
    "high-bar-squat",
    "front-squat"
  ],
  "prerequisites": [
    "Machine or bar familiarity"
  ]
} as MasterExercise;
