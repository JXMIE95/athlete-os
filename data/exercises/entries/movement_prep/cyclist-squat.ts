import type { MasterExercise } from "../../../../types/masterExercise";

export const cyclistSquat: MasterExercise = {
  "version": 1,
  "id": "cyclist-squat",
  "slug": "cyclist-squat",
  "name": "Cyclist Squat",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "ATG",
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
    "ankle": "moderate"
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Cyclist Squat with stable base"
  ],
  "execution": [
    "Execute Cyclist Squat with control and full intent"
  ],
  "coachingCues": [
    "Heels elevated narrow stance",
    "Upright torso knees forward",
    "Full depth with control"
  ],
  "commonMistakes": [
    "Heels not elevated enough",
    "Falling backward",
    "Rising onto toes"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "hip"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "loaded-atg-split-squat"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "poliquin-step"
  ],
  "regressions": [
    "loaded-atg-split-squat"
  ],
  "alternatives": [
    "atg-split-squat",
    "deep-squat-hold"
  ],
  "prerequisites": [
    "Loaded ATG split squat standard"
  ]
} as MasterExercise;
