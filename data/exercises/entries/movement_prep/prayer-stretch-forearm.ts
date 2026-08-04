import type { MasterExercise } from "../../../../types/masterExercise";

export const prayerStretchForearm: MasterExercise = {
  "version": 1,
  "id": "prayer-stretch-forearm",
  "slug": "prayer-stretch-forearm",
  "name": "Prayer Stretch Forearm",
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
    "Set up for Prayer Stretch Forearm with stable base"
  ],
  "execution": [
    "Execute Prayer Stretch Forearm with control and full intent"
  ],
  "coachingCues": [
    "Palms together lower slowly",
    "Elbows apart",
    "Hold gentle"
  ],
  "commonMistakes": [
    "Forcing palms to floor",
    "Thumb pain ignored",
    "Bouncing"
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
      "swapTo": "wrist-cars"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "forearm-wall-stretch"
  ],
  "regressions": [
    "wrist-cars"
  ],
  "alternatives": [
    "quadruped-wrist-prep",
    "push-up"
  ],
  "prerequisites": [
    "Hands together comfort"
  ]
} as MasterExercise;
