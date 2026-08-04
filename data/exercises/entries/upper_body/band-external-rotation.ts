import type { MasterExercise } from "../../../../types/masterExercise";

export const bandExternalRotation: MasterExercise = {
  "version": 1,
  "id": "band-external-rotation",
  "slug": "band-external-rotation",
  "name": "Band External Rotation",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Rotator Cuff",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "rotate",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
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
  "fatigueCost": 30,
  "recoveryCost": 26,
  "difficulty": 1,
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
    "Set up for Band External Rotation with stable base"
  ],
  "execution": [
    "Execute Band External Rotation with control and full intent"
  ],
  "coachingCues": [
    "Elbow 90° fixed",
    "Rotate hand out",
    "Control return"
  ],
  "commonMistakes": [
    "Elbow drifting",
    "Trunk rotation",
    "Band too heavy"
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
      "swapTo": "band-pull-apart"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "rotator-cuff-external-rotation"
  ],
  "regressions": [
    "band-pull-apart"
  ],
  "alternatives": [
    "cable-external-rotation",
    "face-pull"
  ],
  "prerequisites": [
    "Elbow at side pain-free"
  ]
} as MasterExercise;
