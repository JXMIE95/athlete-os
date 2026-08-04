import type { MasterExercise } from "../../../../types/masterExercise";

export const trapBarJump: MasterExercise = {
  "version": 1,
  "id": "trap-bar-jump",
  "slug": "trap-bar-jump",
  "name": "Trap Bar Jump",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Jumping",
  "category": "power",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "power",
  "movementPattern": "jump",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "power",
  "secondaryQualities": [
    "elasticity"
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
    "ankle": "moderate",
    "lowerBack": "low"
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
  "videoUrl": "https://www.youtube.com/watch?v=op9kVnSso6Q",
  "setup": [
    "Set up for Trap Bar Jump with stable base"
  ],
  "execution": [
    "Execute Trap Bar Jump with control and full intent"
  ],
  "coachingCues": [
    "Light load only",
    "Same jump mechanics as vertical",
    "Land quiet"
  ],
  "commonMistakes": [
    "Too heavy load",
    "Bar hitting knees",
    "Rounded pull before jump"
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
      "swapTo": "vertical-jump"
    }
  ],
  "loadModifiers": [
    "No Olympic bar: use kettlebell or medicine ball alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "approach-jump"
  ],
  "regressions": [
    "vertical-jump"
  ],
  "alternatives": [
    "trap-bar-deadlift",
    "squat-jump"
  ],
  "prerequisites": [
    "Trap bar deadlift base"
  ]
} as MasterExercise;
