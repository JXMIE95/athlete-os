import type { MasterExercise } from "../../../../types/masterExercise";

export const chaosAgility: MasterExercise = {
  "version": 1,
  "id": "chaos-agility",
  "slug": "chaos-agility",
  "name": "Chaos Agility",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Athletic Coordination",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "coordination",
  "secondaryQualities": [],
  "transferScore": 90,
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
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 70,
  "recoveryCost": 53,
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
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "improve_skill",
    "develop_power"
  ],
  "coachingTier": "extended",
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set up for Chaos Agility with stable base"
  ],
  "execution": [
    "Execute Chaos Agility with control and full intent"
  ],
  "coachingCues": [
    "Random cues or obstacles",
    "Maintain form under chaos",
    "Full recovery between"
  ],
  "commonMistakes": [
    "Form breakdown for speed",
    "Too long duration",
    "Insufficient rest"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "mirror-drill"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "crossover-step-drill"
  ],
  "regressions": [
    "mirror-drill"
  ],
  "alternatives": [
    "y-agility-drill",
    "pro-shuttle"
  ],
  "prerequisites": [
    "Mirror drill standard"
  ]
} as MasterExercise;
