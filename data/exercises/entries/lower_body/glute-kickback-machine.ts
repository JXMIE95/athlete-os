import type { MasterExercise } from "../../../../types/masterExercise";

export const gluteKickbackMachine: MasterExercise = {
  "version": 1,
  "id": "glute-kickback-machine",
  "slug": "glute-kickback-machine",
  "name": "Glute Kickback Machine",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Hinge",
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
    "glutes"
  ],
  "secondaryMuscles": [],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 38,
  "recoveryCost": 28,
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
  "videoUrl": "https://www.youtube.com/watch?v=SEdqd1n0cvg",
  "setup": [
    "Set up for Glute Kickback Machine with stable base"
  ],
  "execution": [
    "Execute Glute Kickback Machine with control and full intent"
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
    "hip",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "frog-pump"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "cable-kickback"
  ],
  "regressions": [
    "frog-pump"
  ],
  "alternatives": [
    "barbell-hip-thrust"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
