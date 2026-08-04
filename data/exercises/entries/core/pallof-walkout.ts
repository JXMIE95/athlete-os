import type { MasterExercise } from "../../../../types/masterExercise";

export const pallofWalkout: MasterExercise = {
  "version": 1,
  "id": "pallof-walkout",
  "slug": "pallof-walkout",
  "name": "Pallof Walkout",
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
  "transferScore": 80,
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
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Set up for Pallof Walkout with stable base"
  ],
  "execution": [
    "Execute Pallof Walkout with control and full intent"
  ],
  "coachingCues": [
    "Small steps maintaining stack",
    "Band tension constant",
    "Stop when form breaks"
  ],
  "commonMistakes": [
    "Steps too long losing position",
    "Shrugging on walkout",
    "Rushing steps"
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
      "swapTo": "pallof-press"
    }
  ],
  "loadModifiers": [
    "No cable: use band pallof or plank alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "landmine-anti-rotation"
  ],
  "regressions": [
    "pallof-press"
  ],
  "alternatives": [
    "pallof-press",
    "farmer-carry"
  ],
  "prerequisites": [
    "Pallof press standard"
  ]
} as MasterExercise;
