import type { MasterExercise } from "../../../../types/masterExercise";

export const inchworm: MasterExercise = {
  "version": 1,
  "id": "inchworm",
  "slug": "inchworm",
  "name": "Inchworm",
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
    "Set up for Inchworm with stable base"
  ],
  "execution": [
    "Execute Inchworm with control and full intent"
  ],
  "coachingCues": [
    "Soft knees if needed",
    "Walk hands out to strong plank",
    "Walk feet to hands with control"
  ],
  "commonMistakes": [
    "Hyperextending lumbar walking in",
    "Sagging plank",
    "Bouncing hamstrings"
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
      "swapTo": "worlds-greatest-stretch"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "walkout-plank"
  ],
  "regressions": [
    "worlds-greatest-stretch"
  ],
  "alternatives": [
    "down-dog-prep",
    "hip-hinge-dowel"
  ],
  "prerequisites": [
    "Standing hamstring tolerance"
  ]
} as MasterExercise;
