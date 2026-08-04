import type { MasterExercise } from "../../../../types/masterExercise";

export const flyingSprint: MasterExercise = {
  "version": 1,
  "id": "flying-sprint",
  "slug": "flying-sprint",
  "name": "Flying Sprint",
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
    "Set up for Flying Sprint with stable base"
  ],
  "execution": [
    "Execute Flying Sprint with control and full intent"
  ],
  "coachingCues": [
    "Build in before timing zone",
    "Max in fly zone only",
    "Decel after cones"
  ],
  "commonMistakes": [
    "Starting sprint in fly zone",
    "Fly zone too short",
    "No build-up"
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
      "swapTo": "max-velocity-sprint"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "overspeed-sprint"
  ],
  "regressions": [
    "max-velocity-sprint"
  ],
  "alternatives": [
    "build-up-sprint",
    "30m-sprint"
  ],
  "prerequisites": [
    "Max velocity standard"
  ]
} as MasterExercise;
