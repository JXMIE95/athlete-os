import type { MasterExercise } from "../../../../types/masterExercise";

export const kbClean: MasterExercise = {
  "version": 1,
  "id": "kb-clean",
  "slug": "kb-clean",
  "name": "Kettlebell Clean",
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
    "develop_lower_force"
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
    "hamstrings"
  ],
  "secondaryMuscles": [
    "shoulders",
    "core"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "shoulder": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 58,
  "recoveryCost": 45,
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
    "develop_power",
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=uUeV3LwisDI",
  "setup": [
    "Set up for Kettlebell Clean with stable base"
  ],
  "execution": [
    "Execute Kettlebell Clean with control and full intent"
  ],
  "coachingCues": [
    "Zip the bell up",
    "Elbow to ribs",
    "Catch in rack"
  ],
  "commonMistakes": [
    "Rounding lumbar spine",
    "Squatting the hinge",
    "Hyperextending at lockout"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "wrist"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "kb-swing"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "kb-snatch",
    "power-clean"
  ],
  "regressions": [
    "kb-swing",
    "kb-goblet-clean"
  ],
  "alternatives": [
    "kb-goblet-clean",
    "power-clean"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
