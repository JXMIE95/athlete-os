import type { MasterExercise } from "../../../../types/masterExercise";

export const latStretchWall: MasterExercise = {
  "version": 1,
  "id": "lat-stretch-wall",
  "slug": "lat-stretch-wall",
  "name": "Lat Stretch at Wall",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Shoulder Mobility",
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
    "shoulders"
  ],
  "secondaryMuscles": [
    "back"
  ],
  "jointStress": {
    "shoulder": "low",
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
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Lat Stretch at Wall with stable base"
  ],
  "execution": [
    "Execute Lat Stretch at Wall with control and full intent"
  ],
  "coachingCues": [
    "Hinge at hips",
    "Hand on wall overhead",
    "Breathe into side"
  ],
  "commonMistakes": [
    "Lumbar flexion",
    "Shrugging shoulder",
    "Rotating trunk"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 3,
      "swapTo": "foam-roll-lats"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "dead-hang-prep"
  ],
  "regressions": [
    "foam-roll-lats"
  ],
  "alternatives": [
    "bench-t-spine-stretch",
    "down-dog-prep"
  ],
  "prerequisites": [
    "Wall space"
  ]
} as MasterExercise;
