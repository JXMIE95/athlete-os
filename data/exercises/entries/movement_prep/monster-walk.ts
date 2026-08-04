import type { MasterExercise } from "../../../../types/masterExercise";

export const monsterWalk: MasterExercise = {
  "version": 1,
  "id": "monster-walk",
  "slug": "monster-walk",
  "name": "Monster Walk",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Activation",
  "category": "warmup",
  "equipment": [
    "none"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "mobility",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 52,
  "programming": {
    "repRange": "5-12",
    "setRange": "2-4",
    "tempo": "slow owned ROM",
    "rpe": "4-6",
    "rest": "30-60 sec",
    "frequency": "daily or pre-session"
  },
  "primaryMuscles": [
    "glutes"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 25,
  "recoveryCost": 20,
  "difficulty": 2,
  "blueprints": [
    "athletic-foundation",
    "longevity",
    "return-to-sport",
    "running",
    "hybrid",
    "strength",
    "performance"
  ],
  "sports": [
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "improve_mobility"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=SEdqd1n0cvg",
  "setup": [
    "Set up for Monster Walk with stable base"
  ],
  "execution": [
    "Execute Monster Walk with control and full intent"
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
    "hip"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "monster-walk-forward",
    "lateral-band-walk"
  ],
  "regressions": [
    "miniband-clamshell",
    "glute-bridge"
  ],
  "alternatives": [
    "lateral-band-walk",
    "miniband-clamshell"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
