import type { MasterExercise } from "../../../../types/masterExercise";

export const proneTyi: MasterExercise = {
  "version": 1,
  "id": "prone-tyi",
  "slug": "prone-tyi",
  "name": "Prone T-Y-I Raises",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Horizontal Pull",
  "category": "strength",
  "equipment": [
    "dumbbell",
    "bodyweight"
  ],
  "primaryGoal": "hypertrophy",
  "movementPattern": "pull",
  "movementIntent": [
    "build_muscle",
    "restore_recovery"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "stability"
  ],
  "transferScore": 72,
  "programming": {
    "repRange": "8-15",
    "setRange": "3-4",
    "tempo": "3-1-1-0",
    "rpe": "7-8",
    "rest": "60-90 sec",
    "frequency": "2×/week per muscle group"
  },
  "primaryMuscles": [
    "back",
    "shoulders"
  ],
  "secondaryMuscles": [],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 25,
  "recoveryCost": 15,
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
    "build_muscle",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Prone T-Y-I Raises with stable base"
  ],
  "execution": [
    "Execute Prone T-Y-I Raises with control and full intent"
  ],
  "coachingCues": [
    "Own pull position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Shrugging instead of pulling",
    "Using momentum",
    "Incomplete range"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "ytw"
  ],
  "regressions": [
    "face-pull"
  ],
  "alternatives": [
    "prone-y-raise"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
