import type { MasterExercise } from "../../../../types/masterExercise";

export const quadrupedWristPrep: MasterExercise = {
  "version": 1,
  "id": "quadruped-wrist-prep",
  "slug": "quadruped-wrist-prep",
  "name": "Quadruped Wrist Prep",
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
    "Set up for Quadruped Wrist Prep with stable base"
  ],
  "execution": [
    "Execute Quadruped Wrist Prep with control and full intent"
  ],
  "coachingCues": [
    "Rock forward over wrists",
    "Fingers spread",
    "Small ranges"
  ],
  "commonMistakes": [
    "Collapsing",
    "Max extension day one",
    "Ignoring tingling"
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
      "swapTo": "bear-crawl-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "wrist-circles"
  ],
  "regressions": [
    "bear-crawl-prep"
  ],
  "alternatives": [
    "push-up",
    "forearm-wall-stretch"
  ],
  "prerequisites": [
    "Quadruped tolerance"
  ]
} as MasterExercise;
