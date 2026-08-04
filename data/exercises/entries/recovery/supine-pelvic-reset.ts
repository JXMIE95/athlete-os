import type { MasterExercise } from "../../../../types/masterExercise";

export const supinePelvicReset: MasterExercise = {
  "version": 1,
  "id": "supine-pelvic-reset",
  "slug": "supine-pelvic-reset",
  "name": "Supine Pelvic Reset",
  "aliases": [],
  "databaseCategory": "recovery",
  "subcategory": "Recovery",
  "category": "mobility",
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
  "recoveryCost": 2,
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
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for Supine Pelvic Reset with stable base"
  ],
  "execution": [
    "Execute Supine Pelvic Reset with control and full intent"
  ],
  "coachingCues": [
    "Posterior tilt on exhale",
    "Neutral on inhale",
    "Slow cycles"
  ],
  "commonMistakes": [
    "Forcing tilt",
    "Hamstring cramping",
    "Rushing breath"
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
      "swapTo": "diaphragmatic-breathing"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "90-90-breathing-drill"
  ],
  "regressions": [
    "diaphragmatic-breathing"
  ],
  "alternatives": [
    "glute-bridge",
    "legs-up-wall"
  ],
  "prerequisites": [
    "Supine comfort"
  ]
} as MasterExercise;
