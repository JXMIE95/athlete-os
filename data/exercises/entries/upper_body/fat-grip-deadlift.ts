import type { MasterExercise } from "../../../../types/masterExercise";

export const fatGripDeadlift: MasterExercise = {
  "version": 1,
  "id": "fat-grip-deadlift",
  "slug": "fat-grip-deadlift",
  "name": "Fat-Grip Deadlift",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Grip",
  "category": "strength",
  "equipment": [
    "barbell"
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
    "Set up for Fat-Grip Deadlift with stable base"
  ],
  "execution": [
    "Execute Fat-Grip Deadlift with control and full intent"
  ],
  "coachingCues": [
    "Same deadlift form",
    "Grip limits load",
    "Control lockout"
  ],
  "commonMistakes": [
    "Mixed grip cheating",
    "Rounded pull",
    "Too heavy for grip"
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
      "swapTo": "farmer-carry"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "conventional-deadlift"
  ],
  "regressions": [
    "farmer-carry"
  ],
  "alternatives": [
    "dead-hang",
    "plate-pinch-hold"
  ],
  "prerequisites": [
    "Deadlift with double overhand"
  ]
} as MasterExercise;
