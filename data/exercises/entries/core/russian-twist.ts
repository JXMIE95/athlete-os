import type { MasterExercise } from "../../../../types/masterExercise";

export const russianTwist: MasterExercise = {
  "version": 1,
  "id": "russian-twist",
  "slug": "russian-twist",
  "name": "Russian Twist",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Rotation",
  "category": "accessory",
  "equipment": [
    "medicine_ball",
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "rotate",
  "movementIntent": [
    "develop_lower_force"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "coordination",
    "mobility"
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
  "fatigueCost": 30,
  "recoveryCost": 20,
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
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Set up for Russian Twist with stable base"
  ],
  "execution": [
    "Execute Russian Twist with control and full intent"
  ],
  "coachingCues": [
    "Own rotate position before adding load",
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
    "landmine-rotation"
  ],
  "regressions": [
    "half-kneeling-chop"
  ],
  "alternatives": [
    "pallof-press"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
