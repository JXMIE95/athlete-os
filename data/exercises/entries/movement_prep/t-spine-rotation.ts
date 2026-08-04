import type { MasterExercise } from "../../../../types/masterExercise";

export const tSpineRotation: MasterExercise = {
  "version": 1,
  "id": "t-spine-rotation",
  "slug": "t-spine-rotation",
  "name": "T-Spine Rotation",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Mobility",
  "category": "mobility",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "rotate",
  "movementIntent": [
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "mobility",
  "secondaryQualities": [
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
    "back",
    "core"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "lowerBack": "low",
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 8,
  "recoveryCost": 3,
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
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for T-Spine Rotation with stable base"
  ],
  "execution": [
    "Execute T-Spine Rotation with control and full intent"
  ],
  "coachingCues": [
    "Rotate through upper back",
    "Hips stay still",
    "Follow hand with eyes"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "thoracic-windmill",
    "quadruped-rotation"
  ],
  "regressions": [
    "cat-cow",
    "wall-slide"
  ],
  "alternatives": [
    "thoracic-windmill",
    "worlds-greatest-stretch"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
