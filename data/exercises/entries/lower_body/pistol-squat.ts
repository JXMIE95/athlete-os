import type { MasterExercise } from "../../../../types/masterExercise";

export const pistolSquat: MasterExercise = {
  "version": 1,
  "id": "pistol-squat",
  "slug": "pistol-squat",
  "name": "Pistol Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Single Leg",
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Pistol Squat with stable base"
  ],
  "execution": [
    "Execute Pistol Squat with control and full intent"
  ],
  "coachingCues": [
    "Counterbalance arms",
    "Heel down",
    "Control descent"
  ],
  "commonMistakes": [
    "Heel lifting",
    "Knee valgus",
    "Collapsing at bottom"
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
      "swapTo": "skater-squat"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "single-leg-box-squat"
  ],
  "regressions": [
    "skater-squat"
  ],
  "alternatives": [
    "shrimp-squat",
    "atg-split-squat"
  ],
  "prerequisites": [
    "Single-leg strength base"
  ]
} as MasterExercise;
