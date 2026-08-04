import type { MasterExercise } from "../../../../types/masterExercise";

export const goodMorning: MasterExercise = {
  "version": 1,
  "id": "good-morning",
  "slug": "good-morning",
  "name": "Good Morning",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Posterior Chain",
  "category": "warmup",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 81,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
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
    "lowerBack": "moderate",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 43,
  "recoveryCost": 37,
  "difficulty": 5,
  "blueprints": [
    "athletic-foundation",
    "longevity",
    "return-to-sport",
    "running",
    "hybrid",
    "strength",
    "performance"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=nWyx81AfTos",
  "setup": [
    "Set up for Good Morning with stable base"
  ],
  "execution": [
    "Execute Good Morning with control and full intent"
  ],
  "coachingCues": [
    "Soft knees hinge at hips",
    "Bar or hands on upper back",
    "Feel hamstrings load"
  ],
  "commonMistakes": [
    "Rounding lumbar",
    "Too much load early",
    "Squatting not hinging"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "knee"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "glute-ham-raise"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or band alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "romanian-deadlift"
  ],
  "regressions": [
    "glute-ham-raise"
  ],
  "alternatives": [
    "hip-hinge-dowel",
    "back-extension"
  ],
  "prerequisites": [
    "Glute ham raise or hinge base"
  ]
} as MasterExercise;
