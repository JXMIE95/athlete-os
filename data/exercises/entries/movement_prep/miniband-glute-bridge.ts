import type { MasterExercise } from "../../../../types/masterExercise";

export const minibandGluteBridge: MasterExercise = {
  "version": 1,
  "id": "miniband-glute-bridge",
  "slug": "miniband-glute-bridge",
  "name": "Miniband Glute Bridge",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Activation",
  "category": "warmup",
  "equipment": [
    "none"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "locomotion",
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
  "videoUrl": "https://www.youtube.com/watch?v=SEdqd1n0cvg",
  "setup": [
    "Set up for Miniband Glute Bridge with stable base"
  ],
  "execution": [
    "Execute Miniband Glute Bridge with control and full intent"
  ],
  "coachingCues": [
    "Push knees out into band",
    "Full hip extension",
    "2-sec squeeze top"
  ],
  "commonMistakes": [
    "Knees collapsing inward",
    "Pushing through toes only",
    "Overarching back"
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
      "swapTo": "glute-bridge-march"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "glute-bridge"
  ],
  "regressions": [
    "glute-bridge-march"
  ],
  "alternatives": [
    "monster-walk-forward",
    "miniband-clamshell"
  ],
  "prerequisites": [
    "Band above knees"
  ]
} as MasterExercise;
