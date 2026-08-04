import type { MasterExercise } from "../../../../types/masterExercise";

export const sledSprint: MasterExercise = {
  "version": 1,
  "id": "sled-sprint",
  "slug": "sled-sprint",
  "name": "Sled Sprint",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Acceleration",
  "category": "skill",
  "equipment": [
    "sled"
  ],
  "primaryGoal": "skill",
  "movementPattern": "sprint",
  "movementIntent": [
    "improve_skill",
    "develop_power"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "acceleration",
  "secondaryQualities": [],
  "transferScore": 85,
  "programming": {
    "repRange": "10-30m or 3-8 reps",
    "setRange": "4-8",
    "tempo": "quality contacts",
    "rpe": "7-9",
    "rest": "full walk-back",
    "frequency": "2-4×/week"
  },
  "primaryMuscles": [
    "glutes",
    "hamstrings",
    "calves"
  ],
  "secondaryMuscles": [
    "hip_flexors",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 45,
  "recoveryCost": 34,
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
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "improve_skill",
    "develop_power"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Set up for Sled Sprint with stable base"
  ],
  "execution": [
    "Execute Sled Sprint with control and full intent"
  ],
  "coachingCues": [
    "45° lean approximate",
    "Drive knees",
    "Full extension each step"
  ],
  "commonMistakes": [
    "Load too heavy",
    "Rounding back",
    "Slipping on surface"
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
      "swapTo": "resisted-sprint"
    }
  ],
  "loadModifiers": [
    "No sled: use resisted sprint or hill sprint from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "hill-sprint"
  ],
  "regressions": [
    "resisted-sprint"
  ],
  "alternatives": [
    "10m-sprint",
    "block-start"
  ],
  "prerequisites": [
    "Resisted sprint base"
  ]
} as MasterExercise;
