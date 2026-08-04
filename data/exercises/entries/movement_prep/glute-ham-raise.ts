import type { MasterExercise } from "../../../../types/masterExercise";

export const gluteHamRaise: MasterExercise = {
  "version": 1,
  "id": "glute-ham-raise",
  "slug": "glute-ham-raise",
  "name": "Glute Ham Raise",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Posterior Chain",
  "category": "warmup",
  "equipment": [
    "bodyweight"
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
    "lowerBack": "low",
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
  "videoUrl": "https://www.youtube.com/watch?v=_e9vFU9-tkc",
  "setup": [
    "Set up for Glute Ham Raise with stable base"
  ],
  "execution": [
    "Execute Glute Ham Raise with control and full intent"
  ],
  "coachingCues": [
    "Hips extended throughout",
    "Hamstrings control descent",
    "Hands assist lightly only"
  ],
  "commonMistakes": [
    "Breaking at hips",
    "Falling forward uncontrolled",
    "Skipping eccentric phase"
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
      "swapTo": "reverse-hyper"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "good-morning"
  ],
  "regressions": [
    "reverse-hyper"
  ],
  "alternatives": [
    "nordic-curl",
    "back-extension"
  ],
  "prerequisites": [
    "Reverse hyper standard"
  ]
} as MasterExercise;
