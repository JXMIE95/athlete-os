import type { MasterExercise } from "../../../../types/masterExercise";

export const continuousHurdleHop: MasterExercise = {
  "version": 1,
  "id": "continuous-hurdle-hop",
  "slug": "continuous-hurdle-hop",
  "name": "Continuous Hurdle Hop",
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
    "knee": "moderate",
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
    "Set up for Continuous Hurdle Hop with stable base"
  ],
  "execution": [
    "Execute Continuous Hurdle Hop with control and full intent"
  ],
  "coachingCues": [
    "Maintain rhythm through set",
    "Stiff ankle contacts",
    "Reduce hurdles if form breaks"
  ],
  "commonMistakes": [
    "Form breakdown for speed",
    "Too many hurdles",
    "Knee valgus accumulation"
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
      "swapTo": "hurdle-hop"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "depth-jump"
  ],
  "regressions": [
    "hurdle-hop"
  ],
  "alternatives": [
    "reactive-hop",
    "lateral-hurdle-hop"
  ],
  "prerequisites": [
    "Hurdle hop standard"
  ]
} as MasterExercise;
