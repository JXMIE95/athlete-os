import type { MasterExercise } from "../../../../types/masterExercise";

export const antiRotationHold: MasterExercise = {
  "version": 1,
  "id": "anti-rotation-hold",
  "slug": "anti-rotation-hold",
  "name": "Anti-Rotation Hold",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Rotation",
  "category": "accessory",
  "equipment": [
    "bodyweight"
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
  "videoUrl": "https://www.youtube.com/watch?v=6TKktamzq4o",
  "setup": [
    "Set up for Anti-Rotation Hold with stable base"
  ],
  "execution": [
    "Execute Anti-Rotation Hold with control and full intent"
  ],
  "coachingCues": [
    "Hold press position 20-30 sec",
    "Glutes engaged ribs down",
    "Breathe steady through hold"
  ],
  "commonMistakes": [
    "Letting band pull into rotation",
    "Holding breath",
    "Hips shifting sideways"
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
      "swapTo": "band-pallof-press"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pallof-press"
  ],
  "regressions": [
    "band-pallof-press"
  ],
  "alternatives": [
    "band-pallof-press",
    "plank"
  ],
  "prerequisites": [
    "Band pallof press standard"
  ]
} as MasterExercise;
