import type { MasterExercise } from "../../../../types/masterExercise";

export const verticalJumpTest: MasterExercise = {
  "version": 1,
  "id": "vertical-jump-test",
  "slug": "vertical-jump-test",
  "name": "Vertical Jump Test",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Plyometrics",
  "category": "power",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "jump",
  "movementIntent": [
    "develop_power"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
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
  "fatigueCost": 40,
  "recoveryCost": 30,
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
  "videoUrl": "https://www.youtube.com/watch?v=09yR5a4u-6A",
  "setup": [
    "Set up for Vertical Jump Test with stable base"
  ],
  "execution": [
    "Execute Vertical Jump Test with control and full intent"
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
      "swapTo": "squat-jump"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "countermovement-jump"
  ],
  "regressions": [
    "squat-jump"
  ],
  "alternatives": [
    "box-jump"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
