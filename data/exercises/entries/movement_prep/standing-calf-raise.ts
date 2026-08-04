import type { MasterExercise } from "../../../../types/masterExercise";

export const standingCalfRaise: MasterExercise = {
  "version": 1,
  "id": "standing-calf-raise",
  "slug": "standing-calf-raise",
  "name": "Standing Calf Raise",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Calf",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "mobility",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "speed",
    "coordination"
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
    "calves"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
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
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for Standing Calf Raise with stable base"
  ],
  "execution": [
    "Execute Standing Calf Raise with control and full intent"
  ],
  "coachingCues": [
    "Full plantarflexion pause",
    "Control 3 sec lowering",
    "Straight legs"
  ],
  "commonMistakes": [
    "Bouncing at bottom",
    "Rolling onto outer foot",
    "Too much load early"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "ankle",
      "action": "swap",
      "severity": 4,
      "swapTo": "soleus-raise"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "standing-calf-raise"
  ],
  "regressions": [
    "soleus-raise"
  ],
  "alternatives": [
    "eccentric-calf-raise",
    "calf-raise-hold"
  ],
  "prerequisites": [
    "Soleus raise standard"
  ]
} as MasterExercise;
