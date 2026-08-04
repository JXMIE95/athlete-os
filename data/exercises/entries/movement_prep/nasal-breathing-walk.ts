import type { MasterExercise } from "../../../../types/masterExercise";

export const nasalBreathingWalk: MasterExercise = {
  "version": 1,
  "id": "nasal-breathing-walk",
  "slug": "nasal-breathing-walk",
  "name": "Nasal Breathing Walk",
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
    "Set up for Nasal Breathing Walk with stable base"
  ],
  "execution": [
    "Execute Nasal Breathing Walk with control and full intent"
  ],
  "coachingCues": [
    "Inhale and exhale through nose only",
    "Stay relaxed through ribcage",
    "Build nasal tolerance gradually"
  ],
  "commonMistakes": [
    "Mouth breathing under effort",
    "Holding breath while walking",
    "Walking too fast for nasal only"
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
      "swapTo": "box-breathing"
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
    "box-breathing"
  ],
  "alternatives": [
    "90-90-breathing-drill",
    "recovery-walk"
  ],
  "prerequisites": [
    "Pain-free walking"
  ]
} as MasterExercise;
