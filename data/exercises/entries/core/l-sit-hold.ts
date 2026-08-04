import type { MasterExercise } from "../../../../types/masterExercise";

export const lSitHold: MasterExercise = {
  "version": 1,
  "id": "l-sit-hold",
  "slug": "l-sit-hold",
  "name": "L-Sit Hold",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Extension",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_extension",
  "movementIntent": [
    "develop_lower_force",
    "improve_skill"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "strength",
  "secondaryQualities": [],
  "transferScore": 55,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "core"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 42,
  "recoveryCost": 30,
  "difficulty": 4,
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
    "develop_lower_force",
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=6TKktamzq4o",
  "setup": [
    "Set up for L-Sit Hold with stable base"
  ],
  "execution": [
    "Execute L-Sit Hold with control and full intent"
  ],
  "coachingCues": [
    "Own anti_extension position before adding load",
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
    "shoulder",
    "wrist"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "hanging-leg-raise"
  ],
  "regressions": [
    "hollow-hold"
  ],
  "alternatives": [
    "dragon-flag"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
