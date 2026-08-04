import type { MasterExercise } from "../../../../types/masterExercise";

export const donkeyCalfRaise: MasterExercise = {
  "version": 1,
  "id": "donkey-calf-raise",
  "slug": "donkey-calf-raise",
  "name": "Donkey Calf Raise",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Calf",
  "category": "strength",
  "equipment": [
    "machine",
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "step",
  "movementIntent": [
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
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
    "calves"
  ],
  "secondaryMuscles": [
    "hamstrings"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 38,
  "recoveryCost": 28,
  "difficulty": 3,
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
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for Donkey Calf Raise with stable base"
  ],
  "execution": [
    "Execute Donkey Calf Raise with control and full intent"
  ],
  "coachingCues": [
    "Own step position before adding load",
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
    "ankle"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "standing-calf-raise"
  ],
  "regressions": [
    "seated-calf-raise"
  ],
  "alternatives": [
    "pogo-hop"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
