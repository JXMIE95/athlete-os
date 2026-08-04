import type { MasterExercise } from "../../../../types/masterExercise";

export const highKnees: MasterExercise = {
  "version": 1,
  "id": "high-knees",
  "slug": "high-knees",
  "name": "High Knees",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Sprint Drills",
  "category": "skill",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "skill",
  "movementPattern": "locomotion",
  "movementIntent": [
    "improve_skill",
    "develop_capacity"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "skill",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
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
    "hip_flexors",
    "calves"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 30,
  "recoveryCost": 20,
  "difficulty": 2,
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
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=S4z_yVcwhzA",
  "setup": [
    "Set up for High Knees with stable base"
  ],
  "execution": [
    "Execute High Knees with control and full intent"
  ],
  "coachingCues": [
    "Own locomotion position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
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
      "swapTo": "march-skip"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "a-skip"
  ],
  "regressions": [
    "march-skip"
  ],
  "alternatives": [
    "acceleration-sprint"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
