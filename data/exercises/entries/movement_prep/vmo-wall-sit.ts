import type { MasterExercise } from "../../../../types/masterExercise";

export const vmoWallSit: MasterExercise = {
  "version": 1,
  "id": "vmo-wall-sit",
  "slug": "vmo-wall-sit",
  "name": "VMO Wall Sit",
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
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Set up for VMO Wall Sit with stable base"
  ],
  "execution": [
    "Execute VMO Wall Sit with control and full intent"
  ],
  "coachingCues": [
    "Feet shoulder-width",
    "Hold 30-60 sec",
    "Press knees out lightly"
  ],
  "commonMistakes": [
    "Knees caving inward",
    "Hands on thighs",
    "Holding breath"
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
      "swapTo": "step-down"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "wall-sit"
  ],
  "regressions": [
    "step-down"
  ],
  "alternatives": [
    "wall-sit",
    "terminal-knee-extension"
  ],
  "prerequisites": [
    "Step down standard"
  ]
} as MasterExercise;
