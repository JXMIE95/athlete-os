import type { MasterExercise } from "../../../../types/masterExercise";

export const ankleInversionEversion: MasterExercise = {
  "version": 1,
  "id": "ankle-inversion-eversion",
  "slug": "ankle-inversion-eversion",
  "name": "Ankle Inversion Eversion",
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
    "Set up for Ankle Inversion Eversion with stable base"
  ],
  "execution": [
    "Execute Ankle Inversion Eversion with control and full intent"
  ],
  "coachingCues": [
    "Seated or standing support",
    "Slow controlled tilts",
    "Stop before sharp pain"
  ],
  "commonMistakes": [
    "Fast oscillations",
    "Loading painful range",
    "Ignoring nerve symptoms"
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
      "swapTo": "end-range-ankle-lift"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "end-range-ankle-lift"
  ],
  "regressions": [
    "end-range-ankle-lift"
  ],
  "alternatives": [
    "ankle-cars",
    "ankle-mobility-wall"
  ],
  "prerequisites": [
    "End-range ankle lift standard"
  ]
} as MasterExercise;
