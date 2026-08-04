import type { MasterExercise } from "../../../../types/masterExercise";

export const sledDragConditioning: MasterExercise = {
  "version": 1,
  "id": "sled-drag-conditioning",
  "slug": "sled-drag-conditioning",
  "name": "Sled Drag Conditioning",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Sled",
  "category": "conditioning",
  "equipment": [
    "sled"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_capacity",
    "develop_lower_force"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 60,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
  },
  "primaryMuscles": [
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "calves"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 55,
  "recoveryCost": 40,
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
    "field",
    "team",
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Set up for Sled Drag Conditioning with stable base"
  ],
  "execution": [
    "Execute Sled Drag Conditioning with control and full intent"
  ],
  "coachingCues": [
    "Own locomotion position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "sled-push-conditioning"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "forward-sled-drag"
  ],
  "regressions": [
    "sled-push-conditioning"
  ],
  "alternatives": [
    "prowler-push"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
