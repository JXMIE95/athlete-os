import type { MasterExercise } from "../../../../types/masterExercise";

export const endRangeAnkleLift: MasterExercise = {
  "version": 1,
  "id": "end-range-ankle-lift",
  "slug": "end-range-ankle-lift",
  "name": "End-Range Ankle Lift",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Ankle",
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
    "Set up for End-Range Ankle Lift with stable base"
  ],
  "execution": [
    "Execute End-Range Ankle Lift with control and full intent"
  ],
  "coachingCues": [
    "Lift toes at end range",
    "Hold 2-3 seconds",
    "Control lowering"
  ],
  "commonMistakes": [
    "Cramping without pause",
    "Forcing painful range",
    "Skipping calf prep"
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
      "swapTo": "ankle-mobility-wall"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "ankle-inversion-eversion"
  ],
  "regressions": [
    "ankle-mobility-wall"
  ],
  "alternatives": [
    "tibialis-raise",
    "ankle-cars"
  ],
  "prerequisites": [
    "Wall drill familiarity"
  ]
} as MasterExercise;
