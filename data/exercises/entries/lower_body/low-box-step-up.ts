import type { MasterExercise } from "../../../../types/masterExercise";

export const lowBoxStepUp: MasterExercise = {
  "version": 1,
  "id": "low-box-step-up",
  "slug": "low-box-step-up",
  "name": "Low Box Step-Up",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Step Up",
  "category": "strength",
  "equipment": [
    "box",
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "step",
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
    "lowerBack": "moderate"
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
  "videoUrl": "https://www.youtube.com/watch?v=MeIiIdhvXT4",
  "setup": [
    "Set up for Low Box Step-Up with stable base"
  ],
  "execution": [
    "Execute Low Box Step-Up with control and full intent"
  ],
  "coachingCues": [
    "Low box regression",
    "Focus on front leg drive",
    "Tap back foot only"
  ],
  "commonMistakes": [
    "Using back leg spring",
    "Rushing reps",
    "Knee diving inward"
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
      "swapTo": "sit-to-stand"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "step-up"
  ],
  "regressions": [
    "sit-to-stand"
  ],
  "alternatives": [
    "lateral-step-up",
    "box-squat"
  ],
  "prerequisites": [
    "Pain-free knee flexion"
  ]
} as MasterExercise;
