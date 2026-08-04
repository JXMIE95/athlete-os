import type { MasterExercise } from "../../../../types/masterExercise";

export const cableFacePullRow: MasterExercise = {
  "version": 1,
  "id": "cable-face-pull-row",
  "slug": "cable-face-pull-row",
  "name": "Cable Face Pull Row",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Horizontal Pull",
  "category": "strength",
  "equipment": [
    "cable"
  ],
  "primaryGoal": "strength",
  "movementPattern": "pull",
  "movementIntent": [
    "develop_upper_force",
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
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "back",
    "shoulders"
  ],
  "secondaryMuscles": [
    "biceps"
  ],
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
    "develop_upper_force",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Cable Face Pull Row with stable base"
  ],
  "execution": [
    "Execute Cable Face Pull Row with control and full intent"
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
    "face-pull"
  ],
  "regressions": [
    "band-pull-apart"
  ],
  "alternatives": [
    "chest-supported-row"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
