import type { MasterExercise } from "../../../../types/masterExercise";

export const rotatorCuffExternalRotation: MasterExercise = {
  "version": 1,
  "id": "rotator-cuff-external-rotation",
  "slug": "rotator-cuff-external-rotation",
  "name": "Rotator Cuff External Rotation",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Rotator Cuff",
  "category": "strength",
  "equipment": [
    "barbell"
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
    "Set up for Rotator Cuff External Rotation with stable base"
  ],
  "execution": [
    "Execute Rotator Cuff External Rotation with control and full intent"
  ],
  "coachingCues": [
    "Light DB side-lying or standing",
    "Slow tempo",
    "No pain"
  ],
  "commonMistakes": [
    "Using deltoid",
    "Elbow moving",
    "Heavy load"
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
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "cable-external-rotation"
  ],
  "regressions": [
    "band-external-rotation"
  ],
  "alternatives": [
    "ytw",
    "face-pull"
  ],
  "prerequisites": [
    "Band ER standard"
  ]
} as MasterExercise;
