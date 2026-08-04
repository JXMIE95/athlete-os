import type { MasterExercise } from "../../../../types/masterExercise";

export const wallSit: MasterExercise = {
  "version": 1,
  "id": "wall-sit",
  "slug": "wall-sit",
  "name": "Wall Sit",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "VMO",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 76,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "quads"
  ],
  "secondaryMuscles": [
    "glutes",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "low"
  },
  "mobilityRequirements": [
    "ankle dorsiflexion",
    "hip flexion"
  ],
  "fatigueCost": 18,
  "recoveryCost": 15,
  "difficulty": 3,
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
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=MeIiIdhvXT4",
  "setup": [
    "Set up for Wall Sit with stable base"
  ],
  "execution": [
    "Execute Wall Sit with control and full intent"
  ],
  "coachingCues": [
    "Back flat to wall",
    "Thighs parallel when ready",
    "Even foot pressure"
  ],
  "commonMistakes": [
    "Hands on thighs",
    "Knees past toes excessively",
    "Sliding down too low early"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "vmo-wall-sit"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "vmo-wall-sit"
  ],
  "regressions": [
    "vmo-wall-sit"
  ],
  "alternatives": [
    "sit-to-stand",
    "patellar-isometric"
  ],
  "prerequisites": [
    "VMO wall sit standard"
  ]
} as MasterExercise;
