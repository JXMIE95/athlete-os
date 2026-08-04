import type { MasterExercise } from "../../../../types/masterExercise";

export const pawingDrill: MasterExercise = {
  "version": 1,
  "id": "pawing-drill",
  "slug": "pawing-drill",
  "name": "Pawing Drill",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Running Mechanics",
  "category": "skill",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "skill",
  "movementPattern": "locomotion",
  "movementIntent": [
    "improve_skill",
    "develop_power"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "skill",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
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
    "hip_flexors",
    "calves"
  ],
  "secondaryMuscles": [
    "glutes",
    "core"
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
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Set up for Pawing Drill with stable base"
  ],
  "execution": [
    "Execute Pawing Drill with control and full intent"
  ],
  "coachingCues": [
    "Paw ground under center",
    "Stiff ankle on contact",
    "Rhythmic arm drive"
  ],
  "commonMistakes": [
    "Reaching foot forward",
    "Slapping ground",
    "Sitting in hips"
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
      "swapTo": "a-skip"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "posture-run-drill"
  ],
  "regressions": [
    "a-skip"
  ],
  "alternatives": [
    "ankling-drill",
    "wall-drill"
  ],
  "prerequisites": [
    "A-skip standard"
  ]
} as MasterExercise;
