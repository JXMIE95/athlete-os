import type { MasterExercise } from "../../../../types/masterExercise";

export const ex9090BreathingDrill: MasterExercise = {
  "version": 1,
  "id": "90-90-breathing-drill",
  "slug": "90-90-breathing-drill",
  "name": "90-90 Breathing Drill",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Breathing",
  "category": "warmup",
  "equipment": [
    "none"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "breathe",
  "movementIntent": [
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "mobility",
  "secondaryQualities": [],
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
    "general"
  ],
  "missionCompatibility": [
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for 90-90 Breathing Drill with stable base"
  ],
  "execution": [
    "Execute 90-90 Breathing Drill with control and full intent"
  ],
  "coachingCues": [
    "90° hips and knees",
    "Low back stays heavy",
    "Exhale to feel abs engage"
  ],
  "commonMistakes": [
    "Ribs flaring",
    "Chasing big breath over position",
    "Hamstring cramping"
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
    "crocodile-breathing"
  ],
  "regressions": [
    "diaphragmatic-breathing"
  ],
  "alternatives": [
    "supine-breathing-hold",
    "legs-up-wall"
  ],
  "prerequisites": [
    "Supine hip mobility"
  ]
} as MasterExercise;
