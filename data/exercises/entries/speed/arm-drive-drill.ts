import type { MasterExercise } from "../../../../types/masterExercise";

export const armDriveDrill: MasterExercise = {
  "version": 1,
  "id": "arm-drive-drill",
  "slug": "arm-drive-drill",
  "name": "Arm Drive Drill",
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
    "Set up for Arm Drive Drill with stable base"
  ],
  "execution": [
    "Execute Arm Drive Drill with control and full intent"
  ],
  "coachingCues": [
    "90° elbow drive",
    "Hands cheek to pocket",
    "Sync with leg drive"
  ],
  "commonMistakes": [
    "Crossing midline with hands",
    "Straight arm swing",
    "Shrugging shoulders"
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
      "swapTo": "posture-run-drill"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pawing-drill"
  ],
  "regressions": [
    "posture-run-drill"
  ],
  "alternatives": [
    "acceleration-sprint",
    "falling-start"
  ],
  "prerequisites": [
    "Posture run standard"
  ]
} as MasterExercise;
