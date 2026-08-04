import type { MasterExercise } from "../../../../types/masterExercise";

export const supineBreathingHold: MasterExercise = {
  "version": 1,
  "id": "supine-breathing-hold",
  "slug": "supine-breathing-hold",
  "name": "Supine Breathing Hold",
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
    "Set up for Supine Breathing Hold with stable base"
  ],
  "execution": [
    "Execute Supine Breathing Hold with control and full intent"
  ],
  "coachingCues": [
    "Pause 2-3 sec after exhale",
    "Stay calm through hold",
    "Resume without gasping"
  ],
  "commonMistakes": [
    "Breath holding too long",
    "Anxiety during pause",
    "Chest breathing only"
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
    "legs-up-wall",
    "parasympathetic-breathing"
  ],
  "prerequisites": [
    "Supine 90-90 position"
  ]
} as MasterExercise;
