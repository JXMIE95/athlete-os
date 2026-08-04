import type { MasterExercise } from "../../../../types/masterExercise";

export const mirrorDrill: MasterExercise = {
  "version": 1,
  "id": "mirror-drill",
  "slug": "mirror-drill",
  "name": "Mirror Drill",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "coordination",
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
    "knee": "low",
    "ankle": "low"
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
  "coachingTier": "extended",
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set up for Mirror Drill with stable base"
  ],
  "execution": [
    "Execute Mirror Drill with control and full intent"
  ],
  "coachingCues": [
    "Match partner movements",
    "Stay low in athletic stance",
    "Quick feet"
  ],
  "commonMistakes": [
    "Standing upright",
    "Crossing feet",
    "Anticipating not reacting"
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
      "swapTo": "reactive-cut-drill"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "chaos-agility"
  ],
  "regressions": [
    "reactive-cut-drill"
  ],
  "alternatives": [
    "reactive-shuffle",
    "y-agility-drill"
  ],
  "prerequisites": [
    "Reactive cut base"
  ]
} as MasterExercise;
