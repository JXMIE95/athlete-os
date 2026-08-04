import type { MasterExercise } from "../../../../types/masterExercise";

export const ex30mSprint: MasterExercise = {
  "version": 1,
  "id": "30m-sprint",
  "slug": "30m-sprint",
  "name": "30m Sprint",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "speed",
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
    "Set up for 30m Sprint with stable base"
  ],
  "execution": [
    "Execute 30m Sprint with control and full intent"
  ],
  "coachingCues": [
    "Transition to upright",
    "Top speed in 20-30m zone",
    "Walk back recovery"
  ],
  "commonMistakes": [
    "Never reaching upright",
    "Overstriding at max",
    "Too many reps"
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
      "swapTo": "20m-sprint"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "max-velocity-sprint"
  ],
  "regressions": [
    "20m-sprint"
  ],
  "alternatives": [
    "flying-sprint",
    "overspeed-sprint"
  ],
  "prerequisites": [
    "20m sprint standard"
  ]
} as MasterExercise;
