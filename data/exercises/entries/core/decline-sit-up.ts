import type { MasterExercise } from "../../../../types/masterExercise";

export const declineSitUp: MasterExercise = {
  "version": 1,
  "id": "decline-sit-up",
  "slug": "decline-sit-up",
  "name": "Decline Sit-Up",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Flexion",
  "category": "accessory",
  "equipment": [
    "bodyweight",
    "box"
  ],
  "primaryGoal": "strength",
  "movementPattern": "core",
  "movementIntent": [
    "develop_lower_force"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "robustness"
  ],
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
  "fatigueCost": 35,
  "recoveryCost": 25,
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
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=6TKktamzq4o",
  "setup": [
    "Set up for Decline Sit-Up with stable base"
  ],
  "execution": [
    "Execute Decline Sit-Up with control and full intent"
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
    "v-up"
  ],
  "alternatives": [
    "hollow-hold"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
