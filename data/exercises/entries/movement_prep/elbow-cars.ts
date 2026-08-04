import type { MasterExercise } from "../../../../types/masterExercise";

export const elbowCars: MasterExercise = {
  "version": 1,
  "id": "elbow-cars",
  "slug": "elbow-cars",
  "name": "Elbow CARs",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Joint Preparation",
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
    "Set up for Elbow CARs with stable base"
  ],
  "execution": [
    "Execute Elbow CARs with control and full intent"
  ],
  "coachingCues": [
    "Slow full circles",
    "Shoulder stays down",
    "Both directions"
  ],
  "commonMistakes": [
    "Shoulder hiking",
    "Forcing extension pain",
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
    "forearm-pronation-supination"
  ],
  "regressions": [
    "wrist-cars"
  ],
  "alternatives": [
    "band-external-rotation",
    "tricep-pushdown"
  ],
  "prerequisites": [
    "Pain-free elbow flexion"
  ]
} as MasterExercise;
