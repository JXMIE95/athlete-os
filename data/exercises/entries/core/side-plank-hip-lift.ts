import type { MasterExercise } from "../../../../types/masterExercise";

export const sidePlankHipLift: MasterExercise = {
  "version": 1,
  "id": "side-plank-hip-lift",
  "slug": "side-plank-hip-lift",
  "name": "Side Plank Hip Lift",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Lateral Flexion",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_lateral_flexion",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "stability",
  "secondaryQualities": [],
  "transferScore": 80,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "core"
  ],
  "secondaryMuscles": [
    "glutes",
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 30,
  "difficulty": 3,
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
    "develop_lower_force",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=K2VljzCC16g",
  "setup": [
    "Set up for Side Plank Hip Lift with stable base"
  ],
  "execution": [
    "Execute Side Plank Hip Lift with control and full intent"
  ],
  "coachingCues": [
    "Lower hips with control",
    "Drive hips up to neutral",
    "Feet stacked or staggered"
  ],
  "commonMistakes": [
    "Bouncing hips",
    "Rotating trunk",
    "Short range of motion"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "side-plank"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "copenhagen-plank"
  ],
  "regressions": [
    "side-plank"
  ],
  "alternatives": [
    "side-plank",
    "oblique-squeeze"
  ],
  "prerequisites": [
    "Side plank standard"
  ]
} as MasterExercise;
