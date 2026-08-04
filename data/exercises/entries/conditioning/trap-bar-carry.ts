import type { MasterExercise } from "../../../../types/masterExercise";

export const trapBarCarry: MasterExercise = {
  "version": 1,
  "id": "trap-bar-carry",
  "slug": "trap-bar-carry",
  "name": "Trap Bar Carry",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Farmer Carry",
  "category": "conditioning",
  "equipment": [
    "barbell"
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
    "Set up for Trap Bar Carry with stable base"
  ],
  "execution": [
    "Execute Trap Bar Carry with control and full intent"
  ],
  "coachingCues": [
    "Handles at sides stand tall",
    "Brace before each step",
    "Control turns"
  ],
  "commonMistakes": [
    "Trap bar hitting calves",
    "Rushing turns",
    "Hyperextending on lockout"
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
    "No barbell: use dumbbell or band alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "sandbag-carry"
  ],
  "regressions": [
    "farmer-carry"
  ],
  "alternatives": [
    "farmer-carry",
    "yoke-carry"
  ],
  "prerequisites": [
    "Farmer carry standard"
  ]
} as MasterExercise;
