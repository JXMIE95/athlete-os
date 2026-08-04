import type { MasterExercise } from "../../../../types/masterExercise";

export const petersonStepUp: MasterExercise = {
  "version": 1,
  "id": "peterson-step-up",
  "slug": "peterson-step-up",
  "name": "Peterson Step-Up",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Step",
  "category": "strength",
  "equipment": [
    "box",
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "step",
  "movementIntent": [
    "develop_lower_force",
    "develop_capacity"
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
    "quads"
  ],
  "secondaryMuscles": [
    "glutes"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 55,
  "recoveryCost": 45,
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
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Set up for Peterson Step-Up with stable base"
  ],
  "execution": [
    "Execute Peterson Step-Up with control and full intent"
  ],
  "coachingCues": [
    "Own step position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "step-up"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "high-box-step-up"
  ],
  "regressions": [
    "step-up"
  ],
  "alternatives": [
    "spanish-squat"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
