import type { MasterExercise } from "../../../../types/masterExercise";

export const foamRollLats: MasterExercise = {
  "version": 1,
  "id": "foam-roll-lats",
  "slug": "foam-roll-lats",
  "name": "Foam Roll Lats",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Soft Tissue",
  "category": "warmup",
  "equipment": [
    "none"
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
  "fatigueCost": 6,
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
    "Set up for Foam Roll Lats with stable base"
  ],
  "execution": [
    "Execute Foam Roll Lats with control and full intent"
  ],
  "coachingCues": [
    "Arm overhead opens lat",
    "Roll posterior rib line",
    "Breathe into stretch side"
  ],
  "commonMistakes": [
    "Rolling armpit nerve bundle",
    "Shrugging shoulder to ear",
    "Combining with fatigued pulling"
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
      "swapTo": "foam-roll-t-spine"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "lat-stretch-wall"
  ],
  "regressions": [
    "foam-roll-t-spine"
  ],
  "alternatives": [
    "dead-hang-prep",
    "band-pull-apart"
  ],
  "prerequisites": [
    "Side-lying tolerance"
  ]
} as MasterExercise;
