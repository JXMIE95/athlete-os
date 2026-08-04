import type { MasterExercise } from "../../../../types/masterExercise";

export const cableCrunch: MasterExercise = {
  "version": 1,
  "id": "cable-crunch",
  "slug": "cable-crunch",
  "name": "Cable Crunch",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Flexion",
  "category": "accessory",
  "equipment": [
    "cable"
  ],
  "primaryGoal": "hypertrophy",
  "movementPattern": "core",
  "movementIntent": [
    "build_muscle"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "robustness"
  ],
  "transferScore": 55,
  "programming": {
    "repRange": "8-15",
    "setRange": "3-4",
    "tempo": "3-1-1-0",
    "rpe": "7-8",
    "rest": "60-90 sec",
    "frequency": "2×/week per muscle group"
  },
  "primaryMuscles": [
    "core"
  ],
  "secondaryMuscles": [],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 32,
  "recoveryCost": 22,
  "difficulty": 2,
  "blueprints": [
    "athletic-foundation",
    "strength",
    "hypertrophy",
    "hybrid",
    "performance",
    "running",
    "hyrox",
    "fat-loss",
    "longevity"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=oaLJzu2UpRQ",
  "setup": [
    "Set up for Cable Crunch with stable base"
  ],
  "execution": [
    "Execute Cable Crunch with control and full intent"
  ],
  "coachingCues": [
    "Own brace position before adding load",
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
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "weighted-sit-up"
  ],
  "regressions": [
    "dead-bug"
  ],
  "alternatives": [
    "hollow-hold"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
