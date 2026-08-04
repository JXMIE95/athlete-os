import type { MasterExercise } from "../../../../types/masterExercise";

export const supineDeadBug: MasterExercise = {
  "version": 1,
  "id": "supine-dead-bug",
  "slug": "supine-dead-bug",
  "name": "Supine Dead Bug",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Core",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "brace",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "stability",
  "secondaryQualities": [
    "robustness"
  ],
  "transferScore": 75,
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
    "lowerBack": "low",
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 25,
  "recoveryCost": 21,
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
    "develop_lower_force",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Supine Dead Bug with stable base"
  ],
  "execution": [
    "Execute Supine Dead Bug with control and full intent"
  ],
  "coachingCues": [
    "Low back flat to floor",
    "Opposite arm and leg only",
    "Exhale as limbs extend"
  ],
  "commonMistakes": [
    "Arching lumbar off floor",
    "Same-side arm and leg",
    "Rushing reps without breath"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "dead-bug"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "bird-dog",
    "dead-bug"
  ],
  "prerequisites": [
    "Pain-free supine position"
  ]
} as MasterExercise;
