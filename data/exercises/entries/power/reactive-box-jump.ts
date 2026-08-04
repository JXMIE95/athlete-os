import type { MasterExercise } from "../../../../types/masterExercise";

export const reactiveBoxJump: MasterExercise = {
  "version": 1,
  "id": "reactive-box-jump",
  "slug": "reactive-box-jump",
  "name": "Reactive Box Jump",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "elasticity",
  "secondaryQualities": [
    "power"
  ],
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
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "moderate"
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
  "videoUrl": "https://www.youtube.com/watch?v=09yR5a4u-6A",
  "setup": [
    "Set up for Reactive Box Jump with stable base"
  ],
  "execution": [
    "Execute Reactive Box Jump with control and full intent"
  ],
  "coachingCues": [
    "Touch and go off floor",
    "Same box height first",
    "Quiet landing on box"
  ],
  "commonMistakes": [
    "Pausing on ground",
    "Box height too aggressive",
    "Knee cave on takeoff"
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
      "swapTo": "reactive-hop"
    }
  ],
  "loadModifiers": [
    "No box: use squat jump or countermovement jump from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "depth-jump"
  ],
  "regressions": [
    "reactive-hop"
  ],
  "alternatives": [
    "box-jump",
    "hurdle-hop"
  ],
  "prerequisites": [
    "Reactive hop standard"
  ]
} as MasterExercise;
