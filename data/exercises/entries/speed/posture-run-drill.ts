import type { MasterExercise } from "../../../../types/masterExercise";

export const postureRunDrill: MasterExercise = {
  "version": 1,
  "id": "posture-run-drill",
  "slug": "posture-run-drill",
  "name": "Posture Run Drill",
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
    "Set up for Posture Run Drill with stable base"
  ],
  "execution": [
    "Execute Posture Run Drill with control and full intent"
  ],
  "coachingCues": [
    "Tall stack head to hips",
    "Relaxed shoulders",
    "Run 15-20m focus posture"
  ],
  "commonMistakes": [
    "Leaning from waist",
    "Tense upper body",
    "Overstriding for speed"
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
      "swapTo": "wall-drill"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "arm-drive-drill"
  ],
  "regressions": [
    "wall-drill"
  ],
  "alternatives": [
    "build-up-sprint",
    "max-velocity-sprint"
  ],
  "prerequisites": [
    "Wall drill standard"
  ]
} as MasterExercise;
