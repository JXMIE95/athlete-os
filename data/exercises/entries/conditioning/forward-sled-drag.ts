import type { MasterExercise } from "../../../../types/masterExercise";

export const forwardSledDrag: MasterExercise = {
  "version": 1,
  "id": "forward-sled-drag",
  "slug": "forward-sled-drag",
  "name": "Forward Sled Drag",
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
    "Set up for Forward Sled Drag with stable base"
  ],
  "execution": [
    "Execute Forward Sled Drag with control and full intent"
  ],
  "coachingCues": [
    "Lean into straps",
    "Knees track over toes",
    "Long ground contact push"
  ],
  "commonMistakes": [
    "Upright torso killing drive",
    "Knees caving inward",
    "Rope slack between steps"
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
      "swapTo": "backward-sled-drag"
    }
  ],
  "loadModifiers": [
    "No sled: use farmer carry or ruck march from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "prowler-push"
  ],
  "regressions": [
    "backward-sled-drag"
  ],
  "alternatives": [
    "sled-march",
    "backward-sled-drag"
  ],
  "prerequisites": [
    "Backward sled drag standard"
  ]
} as MasterExercise;
