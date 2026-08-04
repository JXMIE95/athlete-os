import type { MasterExercise } from "../../../../types/masterExercise";

export const pallofPress: MasterExercise = {
  "version": 1,
  "id": "pallof-press",
  "slug": "pallof-press",
  "name": "Pallof Press",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Rotation",
  "category": "accessory",
  "equipment": [
    "cable"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_rotate",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "stability",
  "secondaryQualities": [],
  "transferScore": 93,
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
    "glutes",
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 30,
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
    "develop_lower_force",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Cable or band at chest height",
    "Athlete perpendicular to anchor — athletic stance",
    "Hold handle at sternum, elbows in"
  ],
  "execution": [
    "Press straight out — resist rotation",
    "Hold 2s at extension; return under control",
    "8–12 reps/side @ RPE 6–7"
  ],
  "coachingCues": [
    "Cable or band at chest",
    "Press and return with control",
    "Feet hip-width stable"
  ],
  "commonMistakes": [
    "Using arms not core",
    "Standing too narrow",
    "Rotating on return"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "anti-rotation-hold"
    }
  ],
  "loadModifiers": [
    "No cable: use band pallof or plank alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pallof-walkout"
  ],
  "regressions": [
    "anti-rotation-hold"
  ],
  "alternatives": [
    "band-pallof-press",
    "landmine-anti-rotation"
  ],
  "prerequisites": [
    "Anti-rotation hold standard"
  ],
  "assessmentProtocol": [
    "Screen: dead-bug 10/side without lumbar extension",
    "Pass: zero trunk rotation during press",
    "Regress: dead-bug or side-plank"
  ]
} as MasterExercise;
