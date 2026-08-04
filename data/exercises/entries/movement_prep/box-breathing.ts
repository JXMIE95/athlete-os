import type { MasterExercise } from "../../../../types/masterExercise";

export const boxBreathing: MasterExercise = {
  "version": 1,
  "id": "box-breathing",
  "slug": "box-breathing",
  "name": "Box Breathing",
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
    "Set up for Box Breathing with stable base"
  ],
  "execution": [
    "Execute Box Breathing with control and full intent"
  ],
  "coachingCues": [
    "Equal inhale, hold, exhale, hold",
    "4-count each phase",
    "Stay relaxed in holds"
  ],
  "commonMistakes": [
    "Gripping during holds",
    "Over-breathing",
    "Dizziness from forced holds"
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
      "swapTo": "nasal-breathing-walk"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "diaphragmatic-breathing"
  ],
  "regressions": [
    "nasal-breathing-walk"
  ],
  "alternatives": [
    "crocodile-breathing",
    "parasympathetic-breathing"
  ],
  "prerequisites": [
    "Basic breath awareness"
  ]
} as MasterExercise;
