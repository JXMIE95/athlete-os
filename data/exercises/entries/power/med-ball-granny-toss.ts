import type { MasterExercise } from "../../../../types/masterExercise";

export const medBallGrannyToss: MasterExercise = {
  "version": 1,
  "id": "med-ball-granny-toss",
  "slug": "med-ball-granny-toss",
  "name": "Med Ball Granny Toss",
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
    "develop_power"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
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
    "glutes",
    "shoulders"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 36,
  "recoveryCost": 26,
  "difficulty": 2,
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
    "develop_power"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=cnyTQDSE884",
  "setup": [
    "Set up for Med Ball Granny Toss with stable base"
  ],
  "execution": [
    "Execute Med Ball Granny Toss with control and full intent"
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
    "lower_back",
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "overhead-med-ball-throw"
  ],
  "regressions": [
    "med-ball-scoop-toss"
  ],
  "alternatives": [
    "wall-ball"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
