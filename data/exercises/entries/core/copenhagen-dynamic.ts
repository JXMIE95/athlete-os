import type { MasterExercise } from "../../../../types/masterExercise";

export const copenhagenDynamic: MasterExercise = {
  "version": 1,
  "id": "copenhagen-dynamic",
  "slug": "copenhagen-dynamic",
  "name": "Copenhagen Dynamic",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Core",
  "category": "accessory",
  "equipment": [
    "bodyweight",
    "box"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "core",
  "movementIntent": [
    "develop_capacity",
    "develop_lower_force"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "stability"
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
    "core"
  ],
  "secondaryMuscles": [
    "glutes",
    "hip_flexors"
  ],
  "jointStress": {
    "hip": "moderate",
    "knee": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 42,
  "recoveryCost": 28,
  "difficulty": 5,
  "blueprints": [
    "athletic-foundation",
    "strength",
    "hypertrophy",
    "hybrid",
    "performance",
    "running",
    "hyrox",
    "longevity",
    "return-to-sport"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Set up for Copenhagen Dynamic with stable base"
  ],
  "execution": [
    "Execute Copenhagen Dynamic with control and full intent"
  ],
  "coachingCues": [
    "Rep through range",
    "Hips level",
    "Control tempo"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "hip",
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "copenhagen-eccentric"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "copenhagen-adduction"
  ],
  "regressions": [
    "copenhagen-eccentric",
    "copenhagen-plank"
  ],
  "alternatives": [
    "copenhagen-adduction",
    "copenhagen-eccentric"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
