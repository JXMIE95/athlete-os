import type { MasterExercise } from "../../../../types/masterExercise";

export const nordicCurl: MasterExercise = {
  "version": 1,
  "id": "nordic-curl",
  "slug": "nordic-curl",
  "name": "Nordic Curl",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "power"
  ],
  "transferScore": 80,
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=_e9vFU9-tkc",
  "setup": [
    "Anchor feet under pad, partner, or rig",
    "Kneel tall — hips extended, glutes on",
    "Hands ready to catch at bottom"
  ],
  "execution": [
    "Lower slowly — maintain straight line knee to shoulder",
    "Catch at limit; push up with hands if needed",
    "3–6 reps @ controlled tempo; 2–3 min rest"
  ],
  "coachingCues": [
    "Anchored feet hips extended",
    "Lower with control",
    "Push lightly at bottom only"
  ],
  "commonMistakes": [
    "Breaking at hips",
    "Dropping to floor fast",
    "Using hands to pull up"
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
      "swapTo": "assisted-nordic-curl"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "slider-hamstring-curl"
  ],
  "regressions": [
    "assisted-nordic-curl"
  ],
  "alternatives": [
    "assisted-nordic-curl",
    "razor-curl"
  ],
  "prerequisites": [
    "Assisted nordic standard"
  ],
  "assessmentProtocol": [
    "Prerequisite: assisted-nordic-curl × 5",
    "Pass: no hamstring cramp, knee pain ≤3/10",
    "Regress: assisted-nordic-curl or eccentric-calf-raise"
  ]
} as MasterExercise;
