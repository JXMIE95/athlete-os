import type { MasterExercise } from "../../../../types/masterExercise";

export const loadedAtgSplitSquat: MasterExercise = {
  "version": 1,
  "id": "loaded-atg-split-squat",
  "slug": "loaded-atg-split-squat",
  "name": "Loaded ATG Split Squat",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 81,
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
  "fatigueCost": 43,
  "recoveryCost": 37,
  "difficulty": 5,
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
    "Set up for Loaded ATG Split Squat with stable base"
  ],
  "execution": [
    "Execute Loaded ATG Split Squat with control and full intent"
  ],
  "coachingCues": [
    "Load goblet or front rack",
    "Same depth as bodyweight",
    "Control eccentric 3 sec"
  ],
  "commonMistakes": [
    "Load before depth earned",
    "Knee valgus under load",
    "Bouncing out of bottom"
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
      "swapTo": "atg-split-squat"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "cyclist-squat"
  ],
  "regressions": [
    "atg-split-squat"
  ],
  "alternatives": [
    "atg-split-squat",
    "goblet-squat"
  ],
  "prerequisites": [
    "ATG split squat standard"
  ]
} as MasterExercise;
