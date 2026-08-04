import type { MasterExercise } from "../../../../types/masterExercise";

export const forearmPronationSupination: MasterExercise = {
  "version": 1,
  "id": "forearm-pronation-supination",
  "slug": "forearm-pronation-supination",
  "name": "Forearm Pronation Supination",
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
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Forearm Pronation Supination with stable base"
  ],
  "execution": [
    "Execute Forearm Pronation Supination with control and full intent"
  ],
  "coachingCues": [
    "Rotate palm up and down",
    "Upper arm still",
    "Control tempo"
  ],
  "commonMistakes": [
    "Elbow drifting",
    "Shrugging",
    "Fast reps"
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
    "elbow-cars"
  ],
  "regressions": [
    "wrist-cars"
  ],
  "alternatives": [
    "band-external-rotation",
    "dead-hang-prep"
  ],
  "prerequisites": [
    "Elbow at 90°"
  ]
} as MasterExercise;
