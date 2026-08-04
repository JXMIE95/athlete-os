import type { MasterExercise } from "../../../../types/masterExercise";

export const maxVelocitySprint: MasterExercise = {
  "version": 1,
  "id": "max-velocity-sprint",
  "slug": "max-velocity-sprint",
  "name": "Max Velocity Sprint",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Top Speed",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "speed",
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
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Set up for Max Velocity Sprint with stable base"
  ],
  "execution": [
    "Execute Max Velocity Sprint with control and full intent"
  ],
  "coachingCues": [
    "Relaxed at max speed",
    "Front-side mechanics",
    "Minimal back-side kick"
  ],
  "commonMistakes": [
    "Tensing at max speed",
    "Overstriding",
    "Insufficient recovery"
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
      "swapTo": "30m-sprint"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "flying-sprint"
  ],
  "regressions": [
    "30m-sprint"
  ],
  "alternatives": [
    "overspeed-sprint",
    "wicket-run"
  ],
  "prerequisites": [
    "30m sprint standard"
  ]
} as MasterExercise;
