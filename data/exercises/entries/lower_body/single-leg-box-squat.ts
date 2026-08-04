import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegBoxSquat: MasterExercise = {
  "version": 1,
  "id": "single-leg-box-squat",
  "slug": "single-leg-box-squat",
  "name": "Single-Leg Box Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Single Leg",
  "category": "strength",
  "equipment": [
    "box",
    "bodyweight"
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
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Set up for Single-Leg Box Squat with stable base"
  ],
  "execution": [
    "Execute Single-Leg Box Squat with control and full intent"
  ],
  "coachingCues": [
    "Sit to box behind",
    "Front knee tracks",
    "Minimal hand assist"
  ],
  "commonMistakes": [
    "Plopping onto box",
    "Knee cave",
    "Using hands to pull up"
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
      "swapTo": "step-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pistol-squat"
  ],
  "regressions": [
    "step-up"
  ],
  "alternatives": [
    "skater-squat",
    "low-box-step-up"
  ],
  "prerequisites": [
    "Split squat strength"
  ]
} as MasterExercise;
