import type { MasterExercise } from "../../../../types/masterExercise";

export const sandbagCarry: MasterExercise = {
  "version": 1,
  "id": "sandbag-carry",
  "slug": "sandbag-carry",
  "name": "Sandbag Carry",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Farmer Carry",
  "category": "conditioning",
  "equipment": [
    "bodyweight"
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
    "lowerBack": "moderate",
    "shoulder": "low"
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
    "Set up for Sandbag Carry with stable base"
  ],
  "execution": [
    "Execute Sandbag Carry with control and full intent"
  ],
  "coachingCues": [
    "Bear hug or shoulder load",
    "Hug tight ribs down",
    "Walk smooth controlled"
  ],
  "commonMistakes": [
    "Sandbag shifting on shoulder",
    "Leaning away from load",
    "Grip failing before distance"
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
      "swapTo": "trap-bar-carry"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "yoke-carry"
  ],
  "regressions": [
    "trap-bar-carry"
  ],
  "alternatives": [
    "farmer-carry",
    "cross-body-carry"
  ],
  "prerequisites": [
    "Trap bar carry standard"
  ]
} as MasterExercise;
