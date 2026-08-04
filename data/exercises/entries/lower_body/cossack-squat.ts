import type { MasterExercise } from "../../../../types/masterExercise";

export const cossackSquat: MasterExercise = {
  "version": 1,
  "id": "cossack-squat",
  "slug": "cossack-squat",
  "name": "Cossack Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "ATG Split Squat",
  "category": "strength",
  "equipment": [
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Cossack Squat with stable base"
  ],
  "execution": [
    "Execute Cossack Squat with control and full intent"
  ],
  "coachingCues": [
    "Heel down on bending leg",
    "Straight leg toes up",
    "Shift weight slowly"
  ],
  "commonMistakes": [
    "Heel lifting on bent side",
    "Rounding spine",
    "Dropping fast into pain"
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
      "swapTo": "deep-squat-hold"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "lateral-lunge"
  ],
  "regressions": [
    "deep-squat-hold"
  ],
  "alternatives": [
    "atg-split-squat",
    "frog-pump"
  ],
  "prerequisites": [
    "Hip and ankle mobility"
  ]
} as MasterExercise;
