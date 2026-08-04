import type { MasterExercise } from "../../../../types/masterExercise";

export const uprightRow: MasterExercise = {
  "version": 1,
  "id": "upright-row",
  "slug": "upright-row",
  "name": "Upright Row",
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
    "Set up for Upright Row with stable base"
  ],
  "execution": [
    "Execute Upright Row with control and full intent"
  ],
  "coachingCues": [
    "Elbows lead wide",
    "Bar to chest height",
    "Control down"
  ],
  "commonMistakes": [
    "Internal rotation pain",
    "Shrugging excessively",
    "Bar too high"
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
      "swapTo": "face-pull"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "lateral-raise"
  ],
  "regressions": [
    "face-pull"
  ],
  "alternatives": [
    "trap-bar-high-pull",
    "cable-row"
  ],
  "prerequisites": [
    "Shoulder elevation tolerance"
  ]
} as MasterExercise;
