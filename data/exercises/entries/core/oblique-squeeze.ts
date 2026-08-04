import type { MasterExercise } from "../../../../types/masterExercise";

export const obliqueSqueeze: MasterExercise = {
  "version": 1,
  "id": "oblique-squeeze",
  "slug": "oblique-squeeze",
  "name": "Oblique Squeeze",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Lateral Flexion",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_lateral_flexion",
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
    "Set up for Oblique Squeeze with stable base"
  ],
  "execution": [
    "Execute Oblique Squeeze with control and full intent"
  ],
  "coachingCues": [
    "Side-lying ribs down",
    "Lift both legs slightly",
    "Squeeze obliques 2-3 sec"
  ],
  "commonMistakes": [
    "Rolling into extension",
    "Pulling with hip flexor",
    "Neck tension"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "copenhagen-plank"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "copenhagen-plank"
  ],
  "regressions": [
    "copenhagen-plank"
  ],
  "alternatives": [
    "side-plank-hip-lift",
    "pallof-press"
  ],
  "prerequisites": [
    "Copenhagen plank standard"
  ]
} as MasterExercise;
