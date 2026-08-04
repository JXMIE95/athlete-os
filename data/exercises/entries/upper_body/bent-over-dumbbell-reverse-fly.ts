import type { MasterExercise } from "../../../../types/masterExercise";

export const bentOverDumbbellReverseFly: MasterExercise = {
  "version": 1,
  "id": "bent-over-dumbbell-reverse-fly",
  "slug": "bent-over-dumbbell-reverse-fly",
  "name": "Bent-Over Dumbbell Reverse Fly",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Horizontal Pull",
  "category": "strength",
  "equipment": [
    "dumbbell"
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
    "shoulders",
    "back"
  ],
  "secondaryMuscles": [],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 25,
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
    "Set up for Bent-Over Dumbbell Reverse Fly with stable base"
  ],
  "execution": [
    "Execute Bent-Over Dumbbell Reverse Fly with control and full intent"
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
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "face-pull"
  ],
  "regressions": [
    "ytw"
  ],
  "alternatives": [
    "band-pull-apart"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
