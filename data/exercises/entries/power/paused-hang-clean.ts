import type { MasterExercise } from "../../../../types/masterExercise";

export const pausedHangClean: MasterExercise = {
  "version": 1,
  "id": "paused-hang-clean",
  "slug": "paused-hang-clean",
  "name": "Paused Hang Clean",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Olympic",
  "category": "power",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "power",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_power"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "power",
  "secondaryQualities": [
    "robustness"
  ],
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
    "quads"
  ],
  "secondaryMuscles": [
    "back"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 74,
  "recoveryCost": 64,
  "difficulty": 4,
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
  "videoUrl": "https://www.youtube.com/watch?v=uUeV3LwisDI",
  "setup": [
    "Set up for Paused Hang Clean with stable base"
  ],
  "execution": [
    "Execute Paused Hang Clean with control and full intent"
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
      "swapTo": "hang-power-clean"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "hang-clean"
  ],
  "regressions": [
    "hang-power-clean"
  ],
  "alternatives": [
    "power-clean"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
