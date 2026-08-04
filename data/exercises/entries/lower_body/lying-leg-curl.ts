import type { MasterExercise } from "../../../../types/masterExercise";

export const lyingLegCurl: MasterExercise = {
  "version": 1,
  "id": "lying-leg-curl",
  "slug": "lying-leg-curl",
  "name": "Lying Leg Curl",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Hamstring",
  "category": "strength",
  "equipment": [
    "machine"
  ],
  "primaryGoal": "hypertrophy",
  "movementPattern": "hinge",
  "movementIntent": [
    "build_muscle"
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
    "repRange": "8-15",
    "setRange": "3-4",
    "tempo": "3-1-1-0",
    "rpe": "7-8",
    "rest": "60-90 sec",
    "frequency": "2×/week per muscle group"
  },
  "primaryMuscles": [
    "hamstrings"
  ],
  "secondaryMuscles": [
    "glutes"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 42,
  "recoveryCost": 32,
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
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=_e9vFU9-tkc",
  "setup": [
    "Set up for Lying Leg Curl with stable base"
  ],
  "execution": [
    "Execute Lying Leg Curl with control and full intent"
  ],
  "coachingCues": [
    "Own hinge position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rounding lumbar spine",
    "Squatting the hinge",
    "Hyperextending at lockout"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "slider-hamstring-curl"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "seated-leg-curl"
  ],
  "regressions": [
    "slider-hamstring-curl"
  ],
  "alternatives": [
    "nordic-curl"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
