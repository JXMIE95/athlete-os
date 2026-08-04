import type { MasterExercise } from "../../../../types/masterExercise";

export const parasympatheticBreathing: MasterExercise = {
  "version": 1,
  "id": "parasympathetic-breathing",
  "slug": "parasympathetic-breathing",
  "name": "Parasympathetic Breathing",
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
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Set up for Parasympathetic Breathing with stable base"
  ],
  "execution": [
    "Execute Parasympathetic Breathing with control and full intent"
  ],
  "coachingCues": [
    "Extended exhale emphasis",
    "Soft jaw and shoulders",
    "6-10 slow cycles"
  ],
  "commonMistakes": [
    "Aggressive inhale focus",
    "Doing before high-output work",
    "Ignoring dizziness"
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
      "swapTo": "recovery-walk"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "box-breathing"
  ],
  "regressions": [
    "recovery-walk"
  ],
  "alternatives": [
    "legs-up-wall",
    "crocodile-breathing"
  ],
  "prerequisites": [
    "Post-session or high arousal"
  ]
} as MasterExercise;
