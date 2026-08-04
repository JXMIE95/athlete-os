import type { MasterExercise } from "../../../../types/masterExercise";

export const tDrill: MasterExercise = {
  "version": 1,
  "id": "t-drill",
  "slug": "t-drill",
  "name": "T-Drill",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Agility",
  "category": "skill",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "skill",
  "movementPattern": "change_direction",
  "movementIntent": [
    "improve_skill",
    "develop_power"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "change_of_direction",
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
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "core",
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "moderate"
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
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set up for T-Drill with stable base"
  ],
  "execution": [
    "Execute T-Drill with control and full intent"
  ],
  "coachingCues": [
    "Sprint forward shuffle lateral",
    "Touch cones low",
    "Backpedal if programmed"
  ],
  "commonMistakes": [
    "Standing upright on shuffle",
    "Missing cone touches",
    "Slow transitions"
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
      "swapTo": "pro-agility-shuttle"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "y-agility-drill"
  ],
  "regressions": [
    "pro-agility-shuttle"
  ],
  "alternatives": [
    "lateral-shuffle-cod",
    "reactive-shuffle"
  ],
  "prerequisites": [
    "Pro agility shuttle base"
  ]
} as MasterExercise;
