import type { MasterExercise } from "../../../../types/masterExercise";

export const seatedGoodMorning: MasterExercise = {
  "version": 1,
  "id": "seated-good-morning",
  "slug": "seated-good-morning",
  "name": "Seated Good Morning",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Good Morning",
  "category": "strength",
  "equipment": [
    "barbell"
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
    "Set up for Seated Good Morning with stable base"
  ],
  "execution": [
    "Execute Seated Good Morning with control and full intent"
  ],
  "coachingCues": [
    "Sit on bench edge",
    "Hinge with neutral spine",
    "Light load only"
  ],
  "commonMistakes": [
    "Slouching seated",
    "Loading heavy",
    "Painful flexion forcing"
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
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "good-morning"
  ],
  "regressions": [
    "hip-hinge-dowel"
  ],
  "alternatives": [
    "jefferson-curl",
    "romanian-deadlift"
  ],
  "prerequisites": [
    "Hip hinge awareness"
  ]
} as MasterExercise;
