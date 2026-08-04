import type { MasterExercise } from "../../../../types/masterExercise";

export const platePinchHold: MasterExercise = {
  "version": 1,
  "id": "plate-pinch-hold",
  "slug": "plate-pinch-hold",
  "name": "Plate Pinch Hold",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Grip",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "work_capacity",
    "stability"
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
    "biceps",
    "back"
  ],
  "secondaryMuscles": [
    "shoulders"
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
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Set up for Plate Pinch Hold with stable base"
  ],
  "execution": [
    "Execute Plate Pinch Hold with control and full intent"
  ],
  "coachingCues": [
    "Thumb opposes fingers",
    "Stand tall",
    "Hold without shrug"
  ],
  "commonMistakes": [
    "Using straps",
    "Bending elbows",
    "Dropping from height"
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
      "swapTo": "dead-hang"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "farmer-carry"
  ],
  "regressions": [
    "dead-hang"
  ],
  "alternatives": [
    "fat-grip-deadlift",
    "towel-grip-pull-up"
  ],
  "prerequisites": [
    "Grip baseline"
  ]
} as MasterExercise;
