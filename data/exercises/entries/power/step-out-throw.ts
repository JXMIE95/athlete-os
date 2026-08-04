import type { MasterExercise } from "../../../../types/masterExercise";

export const stepOutThrow: MasterExercise = {
  "version": 1,
  "id": "step-out-throw",
  "slug": "step-out-throw",
  "name": "Step-Out Throw",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Throws",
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
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set up for Step-Out Throw with stable base"
  ],
  "execution": [
    "Execute Step-Out Throw with control and full intent"
  ],
  "coachingCues": [
    "Step out to load hip",
    "Throw on front leg block",
    "Decel after throw"
  ],
  "commonMistakes": [
    "Crossover step too wide",
    "Throwing off balance",
    "No decel after release"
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
      "swapTo": "rotational-scoop-throw"
    }
  ],
  "loadModifiers": [
    "No medicine ball: use bodyweight throw or slam alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "chest-pass-reactive"
  ],
  "regressions": [
    "rotational-scoop-throw"
  ],
  "alternatives": [
    "lateral-shuffle-to-sprint",
    "approach-jump"
  ],
  "prerequisites": [
    "Rotational scoop standard"
  ]
} as MasterExercise;
