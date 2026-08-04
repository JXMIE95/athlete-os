import type { MasterExercise } from "../../../../types/masterExercise";

export const barbellComplexConditioning: MasterExercise = {
  "version": 1,
  "id": "barbell-complex-conditioning",
  "slug": "barbell-complex-conditioning",
  "name": "Barbell Complex",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Mixed Modal",
  "category": "conditioning",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_capacity",
    "develop_power"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 57,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
  },
  "primaryMuscles": [
    "glutes",
    "back"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 75,
  "recoveryCost": 58,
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
    "develop_power"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=uUeV3LwisDI",
  "setup": [
    "Set up for Barbell Complex with stable base"
  ],
  "execution": [
    "Execute Barbell Complex with control and full intent"
  ],
  "coachingCues": [
    "Own hinge position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rounding lumbar spine",
    "Squatting the hinge",
    "Hyperextending at lockout"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "kettlebell-complex-conditioning"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "power-clean"
  ],
  "regressions": [
    "kettlebell-complex-conditioning"
  ],
  "alternatives": [
    "mixed-modal-conditioning"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
