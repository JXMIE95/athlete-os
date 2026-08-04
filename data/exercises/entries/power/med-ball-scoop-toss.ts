import type { MasterExercise } from "../../../../types/masterExercise";

export const medBallScoopToss: MasterExercise = {
  "version": 1,
  "id": "med-ball-scoop-toss",
  "slug": "med-ball-scoop-toss",
  "name": "Medicine Ball Scoop Toss",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Medicine Ball",
  "category": "power",
  "equipment": [
    "medicine_ball"
  ],
  "primaryGoal": "power",
  "movementPattern": "throw",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "power",
  "secondaryQualities": [],
  "transferScore": 78,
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
    "glutes",
    "hip_flexors"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 50,
  "recoveryCost": 43,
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
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=cnyTQDSE884",
  "setup": [
    "Set up for Medicine Ball Scoop Toss with stable base"
  ],
  "execution": [
    "Execute Medicine Ball Scoop Toss with control and full intent"
  ],
  "coachingCues": [
    "Scoop from between legs",
    "Extend hips fully",
    "Release at chest height"
  ],
  "commonMistakes": [
    "Rounding on scoop",
    "Tossing not driving hips",
    "Poor release angle"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "overhead-med-ball-throw"
    }
  ],
  "loadModifiers": [
    "No medicine ball: use bodyweight throw or slam alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "rotational-slam"
  ],
  "regressions": [
    "overhead-med-ball-throw"
  ],
  "alternatives": [
    "scoop-throw",
    "approach-jump"
  ],
  "prerequisites": [
    "Overhead throw base"
  ]
} as MasterExercise;
