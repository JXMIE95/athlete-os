import type { MasterExercise } from "../../../../types/masterExercise";

export const trapBarHighPull: MasterExercise = {
  "version": 1,
  "id": "trap-bar-high-pull",
  "slug": "trap-bar-high-pull",
  "name": "Trap Bar High Pull",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Trap Bar",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 55,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "hamstrings",
    "glutes"
  ],
  "secondaryMuscles": [
    "back",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Set up for Trap Bar High Pull with stable base"
  ],
  "execution": [
    "Execute Trap Bar High Pull with control and full intent"
  ],
  "coachingCues": [
    "Explosive hip extension",
    "Elbows high after hip",
    "Land controlled"
  ],
  "commonMistakes": [
    "Arm pulling early",
    "Hyperextending",
    "Too heavy for speed"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "kettlebell-deadlift"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "trap-bar-deadlift"
  ],
  "regressions": [
    "kettlebell-deadlift"
  ],
  "alternatives": [
    "upright-row",
    "push-press"
  ],
  "prerequisites": [
    "Trap bar deadlift"
  ]
} as MasterExercise;
