import type { MasterExercise } from "../../../../types/masterExercise";

export const suitcaseDeadlift: MasterExercise = {
  "version": 1,
  "id": "suitcase-deadlift",
  "slug": "suitcase-deadlift",
  "name": "Suitcase Deadlift",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Hinge",
  "category": "accessory",
  "equipment": [
    "dumbbell",
    "kettlebell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force"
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
    "core",
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "back"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "hip": "low"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 45,
  "recoveryCost": 32,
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
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Zfr6wizR8rs",
  "setup": [
    "Set up for Suitcase Deadlift with stable base"
  ],
  "execution": [
    "Execute Suitcase Deadlift with control and full intent"
  ],
  "coachingCues": [
    "Resist lateral bend",
    "Hinge square",
    "Crush handle"
  ],
  "commonMistakes": [
    "Rounding lumbar spine",
    "Squatting the hinge",
    "Hyperextending at lockout"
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
      "swapTo": "romanian-deadlift"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "suitcase-carry",
    "single-leg-rdl"
  ],
  "regressions": [
    "romanian-deadlift",
    "hip-hinge-dowel"
  ],
  "alternatives": [
    "suitcase-carry",
    "single-leg-rdl"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
