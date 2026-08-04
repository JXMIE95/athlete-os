import type { MasterExercise } from "../../../../types/masterExercise";

export const medicineBallVPass: MasterExercise = {
  "version": 1,
  "id": "medicine-ball-v-pass",
  "slug": "medicine-ball-v-pass",
  "name": "Medicine Ball V-Pass",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Throw",
  "category": "power",
  "equipment": [
    "medicine_ball"
  ],
  "primaryGoal": "power",
  "movementPattern": "throw",
  "movementIntent": [
    "develop_power",
    "develop_upper_force"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "power",
  "secondaryQualities": [],
  "transferScore": 55,
  "programming": {
    "repRange": "1-5",
    "setRange": "3-6",
    "tempo": "explosive intent",
    "rpe": "6-8",
    "rest": "2-4 min",
    "frequency": "2-3×/week when fresh"
  },
  "primaryMuscles": [
    "core",
    "shoulders"
  ],
  "secondaryMuscles": [
    "chest"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 40,
  "recoveryCost": 30,
  "difficulty": 3,
  "blueprints": [
    "performance",
    "hybrid",
    "running",
    "athletic-foundation",
    "strength"
  ],
  "sports": [
    "general",
    "field",
    "court",
    "olympic"
  ],
  "missionCompatibility": [
    "develop_power",
    "develop_upper_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=cnyTQDSE884",
  "setup": [
    "Set up for Medicine Ball V-Pass with stable base"
  ],
  "execution": [
    "Execute Medicine Ball V-Pass with control and full intent"
  ],
  "coachingCues": [
    "Own throw position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "med-ball-chest-pass"
  ],
  "regressions": [
    "wall-ball"
  ],
  "alternatives": [
    "medicine-ball-slam"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
