import type { MasterExercise } from "../../../../types/masterExercise";

export const yokeCarry: MasterExercise = {
  "version": 1,
  "id": "yoke-carry",
  "slug": "yoke-carry",
  "name": "Yoke Carry",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "work_capacity",
    "stability"
  ],
  "transferScore": 87,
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
  "fatigueCost": 70,
  "recoveryCost": 53,
  "difficulty": 5,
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
    "Set up for Yoke Carry with stable base"
  ],
  "execution": [
    "Execute Yoke Carry with control and full intent"
  ],
  "coachingCues": [
    "Bar sits on traps not neck",
    "Short quick steps under load",
    "Eyes forward brace hard"
  ],
  "commonMistakes": [
    "Bar rolling on neck",
    "Overstriding",
    "Standing up before unracking"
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
      "swapTo": "sandbag-carry"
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
    "sandbag-carry"
  ],
  "alternatives": [
    "overhead-carry",
    "trap-bar-carry"
  ],
  "prerequisites": [
    "Sandbag carry standard"
  ]
} as MasterExercise;
