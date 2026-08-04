import type { MasterExercise } from "../../../../types/masterExercise";

export const kbSwing: MasterExercise = {
  "version": 1,
  "id": "kb-swing",
  "slug": "kb-swing",
  "name": "Kettlebell Swing",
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
    "develop_lower_force",
    "develop_capacity"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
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
    "core",
    "back"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "hip": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 55,
  "recoveryCost": 42,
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
    "develop_lower_force",
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=FnCmf-bXCGM",
  "setup": [
    "Set up for Kettlebell Swing with stable base"
  ],
  "execution": [
    "Execute Kettlebell Swing with control and full intent"
  ],
  "coachingCues": [
    "Hinge not squat",
    "Snap hips",
    "Bell floats to eye level"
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
      "swapTo": "trap-bar-jump"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "kb-clean",
    "kb-snatch"
  ],
  "regressions": [
    "hip-hinge-dowel",
    "glute-bridge"
  ],
  "alternatives": [
    "trap-bar-jump",
    "romanian-deadlift"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
