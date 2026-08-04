import type { MasterExercise } from "../../../../types/masterExercise";

export const sledMarch: MasterExercise = {
  "version": 1,
  "id": "sled-march",
  "slug": "sled-march",
  "name": "Sled March",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Sled",
  "category": "conditioning",
  "equipment": [
    "sled"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_capacity",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "work_capacity",
    "stability"
  ],
  "transferScore": 82,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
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
    "knee": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 45,
  "recoveryCost": 34,
  "difficulty": 3,
  "blueprints": [
    "hybrid",
    "fat-loss",
    "running",
    "hyrox",
    "performance",
    "longevity"
  ],
  "sports": [
    "general",
    "running",
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Set up for Sled March with stable base"
  ],
  "execution": [
    "Execute Sled March with control and full intent"
  ],
  "coachingCues": [
    "Low hips drive through balls of feet",
    "Short powerful steps",
    "Hands high on handles"
  ],
  "commonMistakes": [
    "Rounding upper back",
    "Heels dragging",
    "Too much load early"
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
      "swapTo": "farmer-carry"
    }
  ],
  "loadModifiers": [
    "No sled: use farmer carry or ruck march from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "backward-sled-drag"
  ],
  "regressions": [
    "farmer-carry"
  ],
  "alternatives": [
    "forward-sled-drag",
    "prowler-push"
  ],
  "prerequisites": [
    "Farmer carry or march base"
  ]
} as MasterExercise;
