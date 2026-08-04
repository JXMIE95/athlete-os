import type { MasterExercise } from "../../../../types/masterExercise";

export const rackMarch: MasterExercise = {
  "version": 1,
  "id": "rack-march",
  "slug": "rack-march",
  "name": "Rack March",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Carry",
  "category": "accessory",
  "equipment": [
    "dumbbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "work_capacity",
    "stability"
  ],
  "transferScore": 80,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "core",
    "shoulders"
  ],
  "secondaryMuscles": [
    "glutes",
    "back"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 30,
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
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=MeIiIdhvXT4",
  "setup": [
    "Set up for Rack March with stable base"
  ],
  "execution": [
    "Execute Rack March with control and full intent"
  ],
  "coachingCues": [
    "Elbows high bell at sternum",
    "Tall posture each step",
    "Full foot contact"
  ],
  "commonMistakes": [
    "Bell drifting off chest",
    "Leaning back",
    "Short choppy steps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "goblet-squat"
    }
  ],
  "loadModifiers": [
    "No dumbbells: use bodyweight carry regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "suitcase-carry"
  ],
  "regressions": [
    "goblet-squat"
  ],
  "alternatives": [
    "front-rack-carry",
    "farmer-carry"
  ],
  "prerequisites": [
    "Goblet squat and front rack awareness"
  ]
} as MasterExercise;
