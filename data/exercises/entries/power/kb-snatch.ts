import type { MasterExercise } from "../../../../types/masterExercise";

export const kbSnatch: MasterExercise = {
  "version": 1,
  "id": "kb-snatch",
  "slug": "kb-snatch",
  "name": "Kettlebell Snatch",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Power",
  "category": "power",
  "equipment": [
    "kettlebell"
  ],
  "primaryGoal": "power",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_power",
    "develop_capacity"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "power",
  "secondaryQualities": [
    "robustness"
  ],
  "transferScore": 52,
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
    "hamstrings",
    "core"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 65,
  "recoveryCost": 50,
  "difficulty": 5,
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
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=uUeV3LwisDI",
  "setup": [
    "Set up for Kettlebell Snatch with stable base"
  ],
  "execution": [
    "Execute Kettlebell Snatch with control and full intent"
  ],
  "coachingCues": [
    "Punch through at top",
    "Keep bell close",
    "Switch hands if needed"
  ],
  "commonMistakes": [
    "Rounding lumbar spine",
    "Squatting the hinge",
    "Hyperextending at lockout"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "kb-clean"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "power-clean",
    "hang-clean"
  ],
  "regressions": [
    "kb-clean",
    "kb-swing"
  ],
  "alternatives": [
    "kb-clean",
    "power-clean"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
