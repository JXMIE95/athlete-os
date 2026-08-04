import type { MasterExercise } from "../../../../types/masterExercise";

export const crossBodyCarry: MasterExercise = {
  "version": 1,
  "id": "cross-body-carry",
  "slug": "cross-body-carry",
  "name": "Cross-Body Carry",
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
  "videoUrl": "https://www.youtube.com/watch?v=7vhuahWr6Lc",
  "setup": [
    "Set up for Cross-Body Carry with stable base"
  ],
  "execution": [
    "Execute Cross-Body Carry with control and full intent"
  ],
  "coachingCues": [
    "Load across body at hip",
    "Hips stay square",
    "Controlled stride length"
  ],
  "commonMistakes": [
    "Rotating torso into load",
    "Crossing feet",
    "Grip failing before posture"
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
      "swapTo": "suitcase-carry"
    }
  ],
  "loadModifiers": [
    "No dumbbells: use bodyweight carry regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "front-rack-carry"
  ],
  "regressions": [
    "suitcase-carry"
  ],
  "alternatives": [
    "suitcase-carry",
    "sandbag-carry"
  ],
  "prerequisites": [
    "Suitcase carry standard"
  ]
} as MasterExercise;
