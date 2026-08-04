import type { MasterExercise } from "../../../../types/masterExercise";

export const lateralLunge: MasterExercise = {
  "version": 1,
  "id": "lateral-lunge",
  "slug": "lateral-lunge",
  "name": "Lateral Lunge",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Lunge",
  "category": "strength",
  "equipment": [
    "bodyweight"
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
    "Set up for Lateral Lunge with stable base"
  ],
  "execution": [
    "Execute Lateral Lunge with control and full intent"
  ],
  "coachingCues": [
    "Sit hips back on stepping leg",
    "Trail leg straight",
    "Chest up"
  ],
  "commonMistakes": [
    "Knee caving in",
    "Toes turning in",
    "Rounding back"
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
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "cossack-squat"
  ],
  "regressions": [
    "split-squat"
  ],
  "alternatives": [
    "deficit-lunge",
    "front-rack-lunge"
  ],
  "prerequisites": [
    "Hip adductor mobility"
  ]
} as MasterExercise;
