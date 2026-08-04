import type { MasterExercise } from "../../../../types/masterExercise";

export const cableChop: MasterExercise = {
  "version": 1,
  "id": "cable-chop",
  "slug": "cable-chop",
  "name": "Cable Chop",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Prep",
  "category": "accessory",
  "equipment": [
    "cable"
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
  "transferScore": 52,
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
    "shoulders"
  ],
  "jointStress": {
    "lowerBack": "low",
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 30,
  "recoveryCost": 18,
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
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Set up for Cable Chop with stable base"
  ],
  "execution": [
    "Execute Cable Chop with control and full intent"
  ],
  "coachingCues": [
    "Diagonal pull",
    "Hips and thorax rotate",
    "Return slow"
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
    "landmine-rotation",
    "medicine-ball-rotational-throw"
  ],
  "regressions": [
    "pallof-press",
    "anti-rotation-hold"
  ],
  "alternatives": [
    "half-kneeling-chop",
    "landmine-rotation"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
