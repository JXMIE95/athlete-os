import type { MasterExercise } from "../../../../types/masterExercise";

export const pushUpStart: MasterExercise = {
  "version": 1,
  "id": "push-up-start",
  "slug": "push-up-start",
  "name": "Push-Up Start Sprint",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Sprint Drills",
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
  "primaryQuality": "skill",
  "secondaryQualities": [],
  "transferScore": 72,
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
    "glutes"
  ],
  "secondaryMuscles": [
    "chest"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 45,
  "recoveryCost": 35,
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
    "Set up for Push-Up Start Sprint with stable base"
  ],
  "execution": [
    "Execute Push-Up Start Sprint with control and full intent"
  ],
  "coachingCues": [
    "Own sprint position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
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
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "falling-start"
  ],
  "regressions": [
    "3-point-start"
  ],
  "alternatives": [
    "10m-sprint"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
