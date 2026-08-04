import type { MasterExercise } from "../../../../types/masterExercise";

export const deficitLunge: MasterExercise = {
  "version": 1,
  "id": "deficit-lunge",
  "slug": "deficit-lunge",
  "name": "Deficit Lunge",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Lunge",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "lunge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [],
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
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings"
  ],
  "jointStress": {
    "knee": "moderate",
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Set up for Deficit Lunge with stable base"
  ],
  "execution": [
    "Execute Deficit Lunge with control and full intent"
  ],
  "coachingCues": [
    "Front foot on low plate",
    "Extra hip flexion",
    "Control knee travel"
  ],
  "commonMistakes": [
    "Plate too high",
    "Heel lifting",
    "Dropping into knee"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "walking-lunge"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "reverse-lunge"
  ],
  "regressions": [
    "walking-lunge"
  ],
  "alternatives": [
    "front-foot-elevated-split-squat",
    "step-up"
  ],
  "prerequisites": [
    "Reverse lunge standard"
  ]
} as MasterExercise;
