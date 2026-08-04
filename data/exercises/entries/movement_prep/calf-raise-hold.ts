import type { MasterExercise } from "../../../../types/masterExercise";

export const calfRaiseHold: MasterExercise = {
  "version": 1,
  "id": "calf-raise-hold",
  "slug": "calf-raise-hold",
  "name": "Calf Raise Hold",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Achilles",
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
    "ankle": "moderate",
    "knee": "low"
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
    "Set up for Calf Raise Hold with stable base"
  ],
  "execution": [
    "Execute Calf Raise Hold with control and full intent"
  ],
  "coachingCues": [
    "Top position isometric",
    "Straight and bent knee variants",
    "Hold 20-30 sec"
  ],
  "commonMistakes": [
    "Cramping without rest",
    "Rising onto toes unevenly",
    "Painful hold forcing"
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
      "swapTo": "eccentric-calf-raise"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "eccentric-calf-raise"
  ],
  "regressions": [
    "eccentric-calf-raise"
  ],
  "alternatives": [
    "achilles-isometric",
    "standing-calf-raise"
  ],
  "prerequisites": [
    "Eccentric calf raise standard"
  ]
} as MasterExercise;
