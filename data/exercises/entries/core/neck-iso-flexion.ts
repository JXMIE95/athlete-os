import type { MasterExercise } from "../../../../types/masterExercise";

export const neckIsoFlexion: MasterExercise = {
  "version": 1,
  "id": "neck-iso-flexion",
  "slug": "neck-iso-flexion",
  "name": "Neck Isometric Flexion",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Core",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "core",
  "movementIntent": [
    "develop_capacity"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "stability"
  ],
  "transferScore": 55,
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
    "back"
  ],
  "jointStress": {
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 12,
  "recoveryCost": 6,
  "difficulty": 2,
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
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Neck Isometric Flexion with stable base"
  ],
  "execution": [
    "Execute Neck Isometric Flexion with control and full intent"
  ],
  "coachingCues": [
    "Hand on forehead",
    "Push gently",
    "Hold 5-10 seconds"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "neck-iso-extension",
    "neck-iso-lateral"
  ],
  "regressions": [
    "chin-tuck",
    "wall-slide"
  ],
  "alternatives": [
    "neck-iso-extension",
    "neck-iso-lateral"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
