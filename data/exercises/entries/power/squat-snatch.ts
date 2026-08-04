import type { MasterExercise } from "../../../../types/masterExercise";

export const squatSnatch: MasterExercise = {
  "version": 1,
  "id": "squat-snatch",
  "slug": "squat-snatch",
  "name": "Squat Snatch",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Olympic Lifting",
  "category": "power",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "power",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "power",
  "secondaryQualities": [
    "robustness"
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
    "glutes",
    "hamstrings",
    "quads"
  ],
  "secondaryMuscles": [
    "shoulders",
    "core",
    "back"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "shoulder": "moderate",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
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
  "videoUrl": "https://www.youtube.com/watch?v=rrJIyZGlK8c",
  "setup": [
    "Set up for Squat Snatch with stable base"
  ],
  "execution": [
    "Execute Squat Snatch with control and full intent"
  ],
  "coachingCues": [
    "Fast drop under bar",
    "Snatch balance in catch",
    "Stand with bar stacked"
  ],
  "commonMistakes": [
    "Bar forward in catch",
    "Knees caving",
    "Pressing out overhead"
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
      "swapTo": "power-snatch"
    }
  ],
  "loadModifiers": [
    "No Olympic bar: use kettlebell or medicine ball alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "power-snatch"
  ],
  "regressions": [
    "power-snatch"
  ],
  "alternatives": [
    "front-squat",
    "overhead-med-ball-throw"
  ],
  "prerequisites": [
    "Power snatch standard"
  ]
} as MasterExercise;
