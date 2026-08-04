import type { MasterExercise } from "../../../../types/masterExercise";

export const deadHang: MasterExercise = {
  "version": 1,
  "id": "dead-hang",
  "slug": "dead-hang",
  "name": "Dead Hang",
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
  "movementComplexity": 1,
  "skillLevel": 1,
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
  "fatigueCost": 30,
  "recoveryCost": 26,
  "difficulty": 1,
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
    "Set up for Dead Hang with stable base"
  ],
  "execution": [
    "Execute Dead Hang with control and full intent"
  ],
  "coachingCues": [
    "Shoulders engaged slightly",
    "Relax grip if cramping",
    "Breathe steady"
  ],
  "commonMistakes": [
    "Fully relaxed impingement",
    "Too long too soon",
    "Swinging"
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
      "swapTo": "scap-pull-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "towel-grip-pull-up"
  ],
  "regressions": [
    "scap-pull-up"
  ],
  "alternatives": [
    "farmer-carry",
    "pull-up"
  ],
  "prerequisites": [
    "Overhead shoulder tolerance"
  ]
} as MasterExercise;
