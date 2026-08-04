import type { MasterExercise } from "../../../../types/masterExercise";

export const lateralStepUp: MasterExercise = {
  "version": 1,
  "id": "lateral-step-up",
  "slug": "lateral-step-up",
  "name": "Lateral Step-Up",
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
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Set up for Lateral Step-Up with stable base"
  ],
  "execution": [
    "Execute Lateral Step-Up with control and full intent"
  ],
  "coachingCues": [
    "Side onto box",
    "Knee tracks over foot",
    "Stand tall at top"
  ],
  "commonMistakes": [
    "Rotating hips forward",
    "Using inside leg to cheat",
    "Box too high"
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
      "swapTo": "lateral-lunge"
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
    "lateral-lunge"
  ],
  "alternatives": [
    "low-box-step-up",
    "single-leg-box-squat"
  ],
  "prerequisites": [
    "Step-up standard"
  ]
} as MasterExercise;
