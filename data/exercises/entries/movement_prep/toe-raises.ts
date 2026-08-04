import type { MasterExercise } from "../../../../types/masterExercise";

export const toeRaises: MasterExercise = {
  "version": 1,
  "id": "toe-raises",
  "slug": "toe-raises",
  "name": "Toe Raises",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Foot & Ankle",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "mobility",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 52,
  "programming": {
    "repRange": "5-12",
    "setRange": "2-4",
    "tempo": "slow owned ROM",
    "rpe": "4-6",
    "rest": "30-60 sec",
    "frequency": "daily or pre-session"
  },
  "primaryMuscles": [
    "calves"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "ankle": "low",
    "knee": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 8,
  "recoveryCost": 3,
  "difficulty": 1,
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
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for Toe Raises with stable base"
  ],
  "execution": [
    "Execute Toe Raises with control and full intent"
  ],
  "coachingCues": [
    "Lift all toes evenly",
    "Hold briefly at top",
    "Slow eccentric"
  ],
  "commonMistakes": [
    "Rolling to outside foot",
    "Cramping without rest",
    "Replacing tibialis work"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "ankle",
      "action": "swap",
      "severity": 3,
      "swapTo": "foot-intrinsic-raise"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "tibialis-raise"
  ],
  "regressions": [
    "foot-intrinsic-raise"
  ],
  "alternatives": [
    "short-foot-drill",
    "ankle-cars"
  ],
  "prerequisites": [
    "Standing support"
  ]
} as MasterExercise;
