import type { MasterExercise } from "../../../../types/masterExercise";

export const turkishGetUp: MasterExercise = {
  "version": 1,
  "id": "turkish-get-up",
  "slug": "turkish-get-up",
  "name": "Turkish Get-Up",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Sprint Drills",
  "category": "skill",
  "equipment": [
    "kettlebell"
  ],
  "primaryGoal": "skill",
  "movementPattern": "carry",
  "movementIntent": [
    "improve_skill",
    "develop_upper_force",
    "develop_lower_force"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "skill",
  "secondaryQualities": [
    "work_capacity",
    "stability"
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
    "shoulders",
    "core"
  ],
  "secondaryMuscles": [
    "glutes",
    "quads"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 50,
  "recoveryCost": 38,
  "difficulty": 4,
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
    "develop_upper_force",
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=0bWRPC49-KI",
  "setup": [
    "Set up for Turkish Get-Up with stable base"
  ],
  "execution": [
    "Execute Turkish Get-Up with control and full intent"
  ],
  "coachingCues": [
    "Eyes on bell",
    "Own each position",
    "Reverse to return"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "half-kneeling-press"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "overhead-carry",
    "kb-snatch"
  ],
  "regressions": [
    "half-kneeling-press",
    "waiter-carry"
  ],
  "alternatives": [
    "waiter-carry",
    "overhead-carry"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
