import type { MasterExercise } from "../../../../types/masterExercise";

export const spineSegmentalCars: MasterExercise = {
  "version": 1,
  "id": "spine-segmental-cars",
  "slug": "spine-segmental-cars",
  "name": "Spine Segmental CARs",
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Spine Segmental CARs with stable base"
  ],
  "execution": [
    "Execute Spine Segmental CARs with control and full intent"
  ],
  "coachingCues": [
    "Isolate thoracic then lumbar",
    "Small ranges first",
    "Breath at end range"
  ],
  "commonMistakes": [
    "Moving all at once",
    "Painful flexion forcing",
    "Speed over control"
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
      "swapTo": "cat-cow"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "segmental-cat-cow"
  ],
  "regressions": [
    "cat-cow"
  ],
  "alternatives": [
    "jefferson-curl",
    "standing-spine-wave"
  ],
  "prerequisites": [
    "Cat-cow proficiency"
  ]
} as MasterExercise;
