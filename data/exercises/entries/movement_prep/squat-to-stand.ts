import type { MasterExercise } from "../../../../types/masterExercise";

export const squatToStand: MasterExercise = {
  "version": 1,
  "id": "squat-to-stand",
  "slug": "squat-to-stand",
  "name": "Squat-to-Stand",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Mobility",
  "category": "mobility",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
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
    "hamstrings",
    "hip_flexors"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "lowerBack": "low",
    "hip": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 8,
  "recoveryCost": 3,
  "difficulty": 1,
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
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Squat-to-Stand with stable base"
  ],
  "execution": [
    "Execute Squat-to-Stand with control and full intent"
  ],
  "coachingCues": [
    "Grab toes in squat",
    "Straighten legs keeping grip",
    "Return to squat"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "hip"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "jefferson-curl",
    "deep-squat-hold"
  ],
  "regressions": [
    "cat-cow",
    "half-kneeling-hip-flexor"
  ],
  "alternatives": [
    "deep-squat-hold",
    "worlds-greatest-stretch"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
