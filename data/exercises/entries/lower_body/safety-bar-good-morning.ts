import type { MasterExercise } from "../../../../types/masterExercise";

export const safetyBarGoodMorning: MasterExercise = {
  "version": 1,
  "id": "safety-bar-good-morning",
  "slug": "safety-bar-good-morning",
  "name": "Safety Bar Good Morning",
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
  "videoUrl": "https://www.youtube.com/watch?v=Zfr6wizR8rs",
  "setup": [
    "Set up for Safety Bar Good Morning with stable base"
  ],
  "execution": [
    "Execute Safety Bar Good Morning with control and full intent"
  ],
  "coachingCues": [
    "Handles light",
    "Hinge until hamstring limit",
    "Glutes finish"
  ],
  "commonMistakes": [
    "Fighting bar camber",
    "Neck strain",
    "Good morning squat hybrid"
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
      "swapTo": "romanian-deadlift"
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
    "romanian-deadlift"
  ],
  "alternatives": [
    "safety-bar-squat",
    "reverse-hyper"
  ],
  "prerequisites": [
    "Good morning pattern"
  ]
} as MasterExercise;
