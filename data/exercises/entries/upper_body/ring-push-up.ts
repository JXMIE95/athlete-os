import type { MasterExercise } from "../../../../types/masterExercise";

export const ringPushUp: MasterExercise = {
  "version": 1,
  "id": "ring-push-up",
  "slug": "ring-push-up",
  "name": "Ring Push-Up",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Push",
  "category": "strength",
  "equipment": [
    "rings"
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
    "chest",
    "triceps"
  ],
  "secondaryMuscles": [
    "shoulders"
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
  "videoUrl": "https://www.youtube.com/watch?v=-Mbr55h3BeQ",
  "setup": [
    "Set up for Ring Push-Up with stable base"
  ],
  "execution": [
    "Execute Ring Push-Up with control and full intent"
  ],
  "coachingCues": [
    "Turn rings out at top",
    "Stable body line",
    "Control instability"
  ],
  "commonMistakes": [
    "Rings shaking violently",
    "Partial ROM",
    "Shoulders rolling forward"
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
      "swapTo": "incline-push-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "push-up"
  ],
  "regressions": [
    "incline-push-up"
  ],
  "alternatives": [
    "ring-row",
    "dips"
  ],
  "prerequisites": [
    "Push-up proficiency"
  ]
} as MasterExercise;
