import type { MasterExercise } from "../../../../types/masterExercise";

export const fingerExtensionBand: MasterExercise = {
  "version": 1,
  "id": "finger-extension-band",
  "slug": "finger-extension-band",
  "name": "Finger Extension Band",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Wrist",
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
    "Set up for Finger Extension Band with stable base"
  ],
  "execution": [
    "Execute Finger Extension Band with control and full intent"
  ],
  "coachingCues": [
    "Open hand against band",
    "Squeeze open",
    "Avoid cramping"
  ],
  "commonMistakes": [
    "Too heavy band",
    "Elbow moving",
    "High fatigue before training"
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
      "swapTo": "dead-hang-prep"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "wrist-circles"
  ],
  "regressions": [
    "dead-hang-prep"
  ],
  "alternatives": [
    "forearm-wall-stretch",
    "bear-crawl-prep"
  ],
  "prerequisites": [
    "Band on fingers"
  ]
} as MasterExercise;
