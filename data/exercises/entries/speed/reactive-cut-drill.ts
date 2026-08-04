import type { MasterExercise } from "../../../../types/masterExercise";

export const reactiveCutDrill: MasterExercise = {
  "version": 1,
  "id": "reactive-cut-drill",
  "slug": "reactive-cut-drill",
  "name": "Reactive Cut Drill",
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
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set up for Reactive Cut Drill with stable base"
  ],
  "execution": [
    "Execute Reactive Cut Drill with control and full intent"
  ],
  "coachingCues": [
    "React to partner or cue",
    "Low hips on cut",
    "Explode out of cut"
  ],
  "commonMistakes": [
    "Guessing early",
    "Upright on cut",
    "Slow re-acceleration"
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
      "swapTo": "stop-and-go-sprint"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "mirror-drill"
  ],
  "regressions": [
    "stop-and-go-sprint"
  ],
  "alternatives": [
    "505-cod",
    "reactive-shuffle"
  ],
  "prerequisites": [
    "Stop and go COD base"
  ]
} as MasterExercise;
