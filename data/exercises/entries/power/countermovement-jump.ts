import type { MasterExercise } from "../../../../types/masterExercise";

export const countermovementJump: MasterExercise = {
  "version": 1,
  "id": "countermovement-jump",
  "slug": "countermovement-jump",
  "name": "Countermovement Jump",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "elasticity",
  "secondaryQualities": [
    "power"
  ],
  "transferScore": 86,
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=09yR5a4u-6A",
  "setup": [
    "Landing zone clear; stick landings after Countermovement Jump",
    "Approach loaded only when takeoff mechanics are clean",
    "Stop plyo volume when contact time rises"
  ],
  "execution": [
    "Countermovement quick — minimal ground contact",
    "Land soft: hip-knee-ankle absorb",
    "Stick landing 2s before resetting"
  ],
  "coachingCues": [
    "Quick dip then explode",
    "Arms sync with jump",
    "Full hip extension"
  ],
  "commonMistakes": [
    "Slow countermovement",
    "Forward lean",
    "Cutting extension short"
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
      "swapTo": "squat-jump"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "box-jump"
  ],
  "regressions": [
    "squat-jump"
  ],
  "alternatives": [
    "vertical-jump",
    "tuck-jump"
  ],
  "prerequisites": [
    "Squat jump standard"
  ],
  "assessmentProtocol": [
    "Screen: Squat jump standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: squat-jump if form breaks"
  ]
} as MasterExercise;
