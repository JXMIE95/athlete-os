import type { MasterExercise } from "../../../../types/masterExercise";

export const smithMachineSplitSquat: MasterExercise = {
  "version": 1,
  "id": "smith-machine-split-squat",
  "slug": "smith-machine-split-squat",
  "name": "Smith Machine Split Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Split Squat",
  "category": "strength",
  "equipment": [
    "machine"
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
  "videoUrl": "https://www.youtube.com/watch?v=2C-uNgKwPLE",
  "setup": [
    "Set up for Smith Machine Split Squat with stable base"
  ],
  "execution": [
    "Execute Smith Machine Split Squat with control and full intent"
  ],
  "coachingCues": [
    "Foot position set before unrack",
    "Vertical bar path",
    "Control lockout"
  ],
  "commonMistakes": [
    "Feet too narrow",
    "Twisting hips on path",
    "Bouncing bottom"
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
      "swapTo": "split-squat"
    }
  ],
  "loadModifiers": [
    "No machine: use barbell or dumbbell regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "barbell-split-squat"
  ],
  "regressions": [
    "split-squat"
  ],
  "alternatives": [
    "rear-foot-elevated-split-squat",
    "hack-squat"
  ],
  "prerequisites": [
    "Split squat pattern"
  ]
} as MasterExercise;
