import type { MasterExercise } from "../../../../types/masterExercise";

export const kneeSidePlank: MasterExercise = {
  "version": 1,
  "id": "knee-side-plank",
  "slug": "knee-side-plank",
  "name": "Knee Side Plank",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "stability",
  "secondaryQualities": [],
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
    "knee": "low",
    "ankle": "low"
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
  "videoUrl": "https://www.youtube.com/watch?v=oaLJzu2UpRQ",
  "setup": [
    "Set up for Knee Side Plank with stable base"
  ],
  "execution": [
    "Execute Knee Side Plank with control and full intent"
  ],
  "coachingCues": [
    "Knees bent stacked",
    "Hips pushed forward",
    "Top hand on hip or reach"
  ],
  "commonMistakes": [
    "Hips sagging toward floor",
    "Rolling forward or back",
    "Holding breath"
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
      "swapTo": "dead-bug"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "side-plank"
  ],
  "regressions": [
    "dead-bug"
  ],
  "alternatives": [
    "side-plank",
    "plank"
  ],
  "prerequisites": [
    "Dead bug and plank base"
  ]
} as MasterExercise;
