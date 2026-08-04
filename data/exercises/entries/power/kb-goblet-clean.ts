import type { MasterExercise } from "../../../../types/masterExercise";

export const kbGobletClean: MasterExercise = {
  "version": 1,
  "id": "kb-goblet-clean",
  "slug": "kb-goblet-clean",
  "name": "Kettlebell Goblet Clean",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Olympic Lifting",
  "category": "power",
  "equipment": [
    "kettlebell"
  ],
  "primaryGoal": "power",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "power",
  "secondaryQualities": [
    "robustness"
  ],
  "transferScore": 73,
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
  "fatigueCost": 40,
  "recoveryCost": 34,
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
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=MeIiIdhvXT4",
  "setup": [
    "Set up for Kettlebell Goblet Clean with stable base"
  ],
  "execution": [
    "Execute Kettlebell Goblet Clean with control and full intent"
  ],
  "coachingCues": [
    "Bell stays close",
    "Elbows inside on catch",
    "Stand tall squeeze glutes"
  ],
  "commonMistakes": [
    "Bell swinging away",
    "Catching with wrists",
    "Using arms to pull up"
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
      "swapTo": "hang-power-position"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "hang-clean"
  ],
  "regressions": [
    "hang-power-position"
  ],
  "alternatives": [
    "goblet-squat",
    "front-squat"
  ],
  "prerequisites": [
    "Goblet squat standard"
  ]
} as MasterExercise;
