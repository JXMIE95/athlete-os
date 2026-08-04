import type { MasterExercise } from "../../../../types/masterExercise";

export const proShuttle: MasterExercise = {
  "version": 1,
  "id": "pro-shuttle",
  "slug": "pro-shuttle",
  "name": "Pro Shuttle (5-10-5)",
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
    "Set up for Pro Shuttle (5-10-5) with stable base"
  ],
  "execution": [
    "Execute Pro Shuttle (5-10-5) with control and full intent"
  ],
  "coachingCues": [
    "Low hips on turns",
    "Touch lines if testing",
    "First step explosive"
  ],
  "commonMistakes": [
    "Standing up on cuts",
    "Wide plants",
    "Slow first 5 yards"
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
      "swapTo": "stop-and-go-sprint"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pro-agility-shuttle"
  ],
  "regressions": [
    "stop-and-go-sprint"
  ],
  "alternatives": [
    "505-cod",
    "t-drill"
  ],
  "prerequisites": [
    "Stop and go sprint base"
  ]
} as MasterExercise;
