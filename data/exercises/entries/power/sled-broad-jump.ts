import type { MasterExercise } from "../../../../types/masterExercise";

export const sledBroadJump: MasterExercise = {
  "version": 1,
  "id": "sled-broad-jump",
  "slug": "sled-broad-jump",
  "name": "Sled Broad Jump",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Plyometrics",
  "category": "power",
  "equipment": [
    "sled",
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "jump",
  "movementIntent": [
    "develop_power"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "power",
  "secondaryQualities": [
    "elasticity"
  ],
  "transferScore": 82,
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
    "calves"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 58,
  "recoveryCost": 48,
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
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Set up for Sled Broad Jump with stable base"
  ],
  "execution": [
    "Execute Sled Broad Jump with control and full intent"
  ],
  "coachingCues": [
    "Own jump position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Stiff landings",
    "Volume after quality drops",
    "No hip extension on takeoff"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "resisted-sprint"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "broad-jump"
  ],
  "regressions": [
    "resisted-sprint"
  ],
  "alternatives": [
    "trap-bar-jump"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
