import type { MasterExercise } from "../../../../types/masterExercise";

export const cableExternalRotation: MasterExercise = {
  "version": 1,
  "id": "cable-external-rotation",
  "slug": "cable-external-rotation",
  "name": "Cable External Rotation",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Rotator Cuff",
  "category": "strength",
  "equipment": [
    "cable"
  ],
  "primaryGoal": "strength",
  "movementPattern": "rotate",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "coordination",
    "mobility"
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
    "shoulders"
  ],
  "secondaryMuscles": [
    "back"
  ],
  "jointStress": {
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 30,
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
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Cable External Rotation with stable base"
  ],
  "execution": [
    "Execute Cable External Rotation with control and full intent"
  ],
  "coachingCues": [
    "Cable at elbow height",
    "Rotate out",
    "No trunk"
  ],
  "commonMistakes": [
    "Stepping too far",
    "Shrugging",
    "Using momentum"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "band-external-rotation"
    }
  ],
  "loadModifiers": [
    "No cable: use band or dumbbell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "rotator-cuff-external-rotation"
  ],
  "regressions": [
    "band-external-rotation"
  ],
  "alternatives": [
    "face-pull",
    "ytw"
  ],
  "prerequisites": [
    "Band ER proficiency"
  ]
} as MasterExercise;
