import type { MasterExercise } from "../../../../types/masterExercise";

export const cablePullThrough: MasterExercise = {
  "version": 1,
  "id": "cable-pull-through",
  "slug": "cable-pull-through",
  "name": "Cable Pull-Through",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Romanian Deadlift",
  "category": "strength",
  "equipment": [
    "cable"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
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
    "hamstrings",
    "glutes"
  ],
  "secondaryMuscles": [
    "back",
    "core"
  ],
  "jointStress": {
    "lowerBack": "high",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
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
  "videoUrl": "https://www.youtube.com/watch?v=FnCmf-bXCGM",
  "setup": [
    "Set up for Cable Pull-Through with stable base"
  ],
  "execution": [
    "Execute Cable Pull-Through with control and full intent"
  ],
  "coachingCues": [
    "Face away from stack",
    "Hinge with neutral spine",
    "Glutes finish pull"
  ],
  "commonMistakes": [
    "Squatting movement",
    "Rounding back",
    "Arms pulling not hips"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "hip-hinge-dowel"
    }
  ],
  "loadModifiers": [
    "No cable: use band or dumbbell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "romanian-deadlift"
  ],
  "regressions": [
    "hip-hinge-dowel"
  ],
  "alternatives": [
    "glute-bridge",
    "kettlebell-deadlift"
  ],
  "prerequisites": [
    "Hip hinge pattern"
  ]
} as MasterExercise;
