import type { MasterExercise } from "../../../../types/masterExercise";

export const sideLyingWindmill: MasterExercise = {
  "version": 1,
  "id": "side-lying-windmill",
  "slug": "side-lying-windmill",
  "name": "Side-Lying Windmill",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Thoracic Mobility",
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
    "back"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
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
    "Set up for Side-Lying Windmill with stable base"
  ],
  "execution": [
    "Execute Side-Lying Windmill with control and full intent"
  ],
  "coachingCues": [
    "Both knees bent",
    "Top hand traces arc overhead",
    "Follow thumb with eyes"
  ],
  "commonMistakes": [
    "Lumbar arching",
    "Forcing hand to floor behind",
    "Straight legs unstable"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 3,
      "swapTo": "90-90-breathing-drill"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "open-book-stretch"
  ],
  "regressions": [
    "90-90-breathing-drill"
  ],
  "alternatives": [
    "wall-angels",
    "thread-the-needle"
  ],
  "prerequisites": [
    "Side-lying knee support"
  ]
} as MasterExercise;
