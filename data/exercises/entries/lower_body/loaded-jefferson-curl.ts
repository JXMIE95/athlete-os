import type { MasterExercise } from "../../../../types/masterExercise";

export const loadedJeffersonCurl: MasterExercise = {
  "version": 1,
  "id": "loaded-jefferson-curl",
  "slug": "loaded-jefferson-curl",
  "name": "Loaded Jefferson Curl",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Hinge",
  "category": "strength",
  "equipment": [
    "barbell",
    "dumbbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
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
    "back"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 25,
  "recoveryCost": 20,
  "difficulty": 2,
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
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=nWyx81AfTos",
  "setup": [
    "Set up for Loaded Jefferson Curl with stable base"
  ],
  "execution": [
    "Execute Loaded Jefferson Curl with control and full intent"
  ],
  "coachingCues": [
    "Controlled tempo",
    "Full range of motion",
    "Brace core"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Loss of position"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "jefferson-curl"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "good-morning",
    "romanian-deadlift"
  ],
  "regressions": [
    "jefferson-curl",
    "romanian-deadlift"
  ],
  "alternatives": [
    "good-morning",
    "romanian-deadlift"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
