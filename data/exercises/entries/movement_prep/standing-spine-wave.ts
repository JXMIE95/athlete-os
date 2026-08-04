import type { MasterExercise } from "../../../../types/masterExercise";

export const standingSpineWave: MasterExercise = {
  "version": 1,
  "id": "standing-spine-wave",
  "slug": "standing-spine-wave",
  "name": "Standing Spine Wave",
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
  "videoUrl": "https://www.youtube.com/watch?v=nWyx81AfTos",
  "setup": [
    "Set up for Standing Spine Wave with stable base"
  ],
  "execution": [
    "Execute Standing Spine Wave with control and full intent"
  ],
  "coachingCues": [
    "Roll down vertebra by vertebra",
    "Soft knees at bottom",
    "Reverse up slowly"
  ],
  "commonMistakes": [
    "Bending knees only at bottom",
    "Rushing wave",
    "Dizziness—reduce range"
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
      "swapTo": "cat-cow-flow"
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
    "cat-cow-flow"
  ],
  "alternatives": [
    "jefferson-curl",
    "down-dog-prep"
  ],
  "prerequisites": [
    "Standing balance"
  ]
} as MasterExercise;
