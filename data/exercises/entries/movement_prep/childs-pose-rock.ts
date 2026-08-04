import type { MasterExercise } from "../../../../types/masterExercise";

export const childsPoseRock: MasterExercise = {
  "version": 1,
  "id": "childs-pose-rock",
  "slug": "childs-pose-rock",
  "name": "Child's Pose Rock",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Mobility",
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
    "Set up for Child's Pose Rock with stable base"
  ],
  "execution": [
    "Execute Child's Pose Rock with control and full intent"
  ],
  "coachingCues": [
    "Knees wide or narrow intentionally",
    "Rock gently into hip flexion",
    "Relax shoulders"
  ],
  "commonMistakes": [
    "Compressive knee pain ignored",
    "Static hold only forever",
    "Forcing chest to floor"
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
    "quadruped-rock-back"
  ],
  "regressions": [
    "cat-cow"
  ],
  "alternatives": [
    "prayer-stretch-tspine",
    "down-dog-prep"
  ],
  "prerequisites": [
    "Knee flexion tolerance"
  ]
} as MasterExercise;
