import type { MasterExercise } from "../../../../types/masterExercise";

export const benchTSpineStretch: MasterExercise = {
  "version": 1,
  "id": "bench-t-spine-stretch",
  "slug": "bench-t-spine-stretch",
  "name": "Bench T-Spine Stretch",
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Bench T-Spine Stretch with stable base"
  ],
  "execution": [
    "Execute Bench T-Spine Stretch with control and full intent"
  ],
  "coachingCues": [
    "Elbows on bench",
    "Sit hips back",
    "Drive chest through"
  ],
  "commonMistakes": [
    "Lumbar hyperextension",
    "Elbows too wide",
    "Neck cranked up"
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
      "swapTo": "thoracic-extension-roller"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "prayer-stretch-tspine"
  ],
  "regressions": [
    "thoracic-extension-roller"
  ],
  "alternatives": [
    "lat-stretch-wall",
    "dead-hang-prep"
  ],
  "prerequisites": [
    "Bench or box available"
  ]
} as MasterExercise;
