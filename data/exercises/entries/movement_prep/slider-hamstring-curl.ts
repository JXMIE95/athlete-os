import type { MasterExercise } from "../../../../types/masterExercise";

export const sliderHamstringCurl: MasterExercise = {
  "version": 1,
  "id": "slider-hamstring-curl",
  "slug": "slider-hamstring-curl",
  "name": "Slider Hamstring Curl",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Hamstrings",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "power"
  ],
  "transferScore": 76,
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
  "fatigueCost": 18,
  "recoveryCost": 15,
  "difficulty": 3,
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
    "Set up for Slider Hamstring Curl with stable base"
  ],
  "execution": [
    "Execute Slider Hamstring Curl with control and full intent"
  ],
  "coachingCues": [
    "Hips up throughout",
    "Slide heels to glutes",
    "Control return"
  ],
  "commonMistakes": [
    "Hips dropping",
    "Knees flaring wide",
    "Using momentum"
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
      "swapTo": "nordic-curl"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "razor-curl"
  ],
  "regressions": [
    "nordic-curl"
  ],
  "alternatives": [
    "glute-bridge",
    "assisted-nordic-curl"
  ],
  "prerequisites": [
    "Nordic curl or bridge base"
  ]
} as MasterExercise;
