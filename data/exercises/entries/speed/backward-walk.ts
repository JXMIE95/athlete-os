import type { MasterExercise } from "../../../../types/masterExercise";

export const backwardWalk: MasterExercise = {
  "version": 1,
  "id": "backward-walk",
  "slug": "backward-walk",
  "name": "Backward Walk",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Running Drills",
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
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "speed",
  "secondaryQualities": [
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
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 12,
  "recoveryCost": 6,
  "difficulty": 1,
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
    "Set up for Backward Walk with stable base"
  ],
  "execution": [
    "Execute Backward Walk with control and full intent"
  ],
  "coachingCues": [
    "Controlled tempo",
    "Full range of motion",
    "Brace core"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Loss of position"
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
    "backward-sled-drag",
    "backward-run"
  ],
  "regressions": [
    "march-skip",
    "recovery-walk"
  ],
  "alternatives": [
    "backward-sled-drag",
    "farmer-carry"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
