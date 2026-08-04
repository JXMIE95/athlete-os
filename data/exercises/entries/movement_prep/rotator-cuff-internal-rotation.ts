import type { MasterExercise } from "../../../../types/masterExercise";

export const rotatorCuffInternalRotation: MasterExercise = {
  "version": 1,
  "id": "rotator-cuff-internal-rotation",
  "slug": "rotator-cuff-internal-rotation",
  "name": "Rotator Cuff Internal Rotation",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Activation",
  "category": "accessory",
  "equipment": [
    "dumbbell"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "rotate",
  "movementIntent": [
    "develop_capacity",
    "restore_recovery"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "coordination",
    "mobility"
  ],
  "transferScore": 52,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "shoulders"
  ],
  "secondaryMuscles": [
    "chest"
  ],
  "jointStress": {
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 12,
  "recoveryCost": 6,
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
    "general"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Rotator Cuff Internal Rotation with stable base"
  ],
  "execution": [
    "Execute Rotator Cuff Internal Rotation with control and full intent"
  ],
  "coachingCues": [
    "Elbow pinned",
    "Rotate in slow",
    "No trunk movement"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "band-internal-rotation"
  ],
  "regressions": [
    "band-pull-apart",
    "shoulder-cars"
  ],
  "alternatives": [
    "band-internal-rotation",
    "sleeper-stretch"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
