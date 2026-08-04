import type { MasterExercise } from "../../../../types/masterExercise";

export const rearDeltFly: MasterExercise = {
  "version": 1,
  "id": "rear-delt-fly",
  "slug": "rear-delt-fly",
  "name": "Rear Delt Fly",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Shoulders",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "push",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "coordination"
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
    "shoulder": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 55,
  "recoveryCost": 47,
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
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Rear Delt Fly with stable base"
  ],
  "execution": [
    "Execute Rear Delt Fly with control and full intent"
  ],
  "coachingCues": [
    "Hinge chest parallel",
    "Lead with elbows back",
    "Squeeze rear delts"
  ],
  "commonMistakes": [
    "Using traps",
    "Momentum swing",
    "Too much weight"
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
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "face-pull"
  ],
  "regressions": [
    "band-pull-apart"
  ],
  "alternatives": [
    "ytw",
    "chest-supported-row"
  ],
  "prerequisites": [
    "Hinge or bench setup"
  ]
} as MasterExercise;
