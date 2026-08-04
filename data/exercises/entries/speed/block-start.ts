import type { MasterExercise } from "../../../../types/masterExercise";

export const blockStart: MasterExercise = {
  "version": 1,
  "id": "block-start",
  "slug": "block-start",
  "name": "Block Start",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Acceleration",
  "category": "skill",
  "equipment": [
    "bodyweight"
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
    "Set up for Block Start with stable base"
  ],
  "execution": [
    "Execute Block Start with control and full intent"
  ],
  "coachingCues": [
    "Shins parallel to track",
    "Explode on cue",
    "Push through first 10m"
  ],
  "commonMistakes": [
    "Feet slipping in blocks",
    "Overstriding first steps",
    "Head looking up early"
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
      "swapTo": "3-point-start"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "acceleration-sprint"
  ],
  "regressions": [
    "3-point-start"
  ],
  "alternatives": [
    "10m-sprint",
    "hill-sprint"
  ],
  "prerequisites": [
    "3-point start standard"
  ]
} as MasterExercise;
