import type { MasterExercise } from "../../../../types/masterExercise";

export const forearmWallStretch: MasterExercise = {
  "version": 1,
  "id": "forearm-wall-stretch",
  "slug": "forearm-wall-stretch",
  "name": "Forearm Wall Stretch",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Wrist",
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
    "core"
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
  "videoUrl": "https://www.youtube.com/watch?v=-Mbr55h3BeQ",
  "setup": [
    "Set up for Forearm Wall Stretch with stable base"
  ],
  "execution": [
    "Execute Forearm Wall Stretch with control and full intent"
  ],
  "coachingCues": [
    "Arm straight palm up/down",
    "Shoulder down",
    "30s each"
  ],
  "commonMistakes": [
    "Shrugging",
    "Elbow bent",
    "Nerve symptoms"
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
      "swapTo": "prayer-stretch-forearm"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "wrist-circles"
  ],
  "regressions": [
    "prayer-stretch-forearm"
  ],
  "alternatives": [
    "quadruped-wrist-prep",
    "dead-hang-prep"
  ],
  "prerequisites": [
    "Wall available"
  ]
} as MasterExercise;
