import type { MasterExercise } from "../../../../types/masterExercise";

export const depthJump: MasterExercise = {
  "version": 1,
  "id": "depth-jump",
  "slug": "depth-jump",
  "name": "Depth Jump",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Plyometrics",
  "category": "power",
  "equipment": [
    "box",
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "jump",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "elasticity",
  "secondaryQualities": [
    "power"
  ],
  "transferScore": 83,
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
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "core"
  ],
  "jointStress": {
    "knee": "high",
    "ankle": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 75,
  "recoveryCost": 64,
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
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=09yR5a4u-6A",
  "setup": [
    "Set up for Depth Jump with stable base"
  ],
  "execution": [
    "Execute Depth Jump with control and full intent"
  ],
  "coachingCues": [
    "Step off not jump off",
    "Minimal ground contact",
    "Maximize reactive height"
  ],
  "commonMistakes": [
    "Stepping off too high early",
    "Long ground contact",
    "Knee valgus on contact"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "knee",
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "box-jump"
    }
  ],
  "loadModifiers": [
    "No box: use squat jump or countermovement jump from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "reactive-box-jump"
  ],
  "regressions": [
    "box-jump"
  ],
  "alternatives": [
    "drop-landing",
    "reactive-hop"
  ],
  "prerequisites": [
    "Box jump and landing base"
  ]
} as MasterExercise;
