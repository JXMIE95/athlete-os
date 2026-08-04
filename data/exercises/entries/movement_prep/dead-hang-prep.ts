import type { MasterExercise } from "../../../../types/masterExercise";

export const deadHangPrep: MasterExercise = {
  "version": 1,
  "id": "dead-hang-prep",
  "slug": "dead-hang-prep",
  "name": "Dead Hang Prep",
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
    "Set up for Dead Hang Prep with stable base"
  ],
  "execution": [
    "Execute Dead Hang Prep with control and full intent"
  ],
  "coachingCues": [
    "Shoulders engaged not fully relaxed",
    "Short hangs 10-20s",
    "Grip comfortable"
  ],
  "commonMistakes": [
    "Dropping into lax hang",
    "Painful impingement ignored",
    "Too long too soon"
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
      "swapTo": "lat-stretch-wall"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "scap-pull-up"
  ],
  "regressions": [
    "lat-stretch-wall"
  ],
  "alternatives": [
    "band-pull-apart",
    "face-pull"
  ],
  "prerequisites": [
    "Overhead tolerance"
  ]
} as MasterExercise;
