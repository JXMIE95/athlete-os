import type { MasterExercise } from "../../../../types/masterExercise";

export const postureResetStand: MasterExercise = {
  "version": 1,
  "id": "posture-reset-stand",
  "slug": "posture-reset-stand",
  "name": "Posture Reset Stand",
  "aliases": [],
  "databaseCategory": "recovery",
  "subcategory": "Reset Drills",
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Posture Reset Stand with stable base"
  ],
  "execution": [
    "Execute Posture Reset Stand with control and full intent"
  ],
  "coachingCues": [
    "Ribs over pelvis",
    "Chin tuck light",
    "10 breaths"
  ],
  "commonMistakes": [
    "Military arch forcing",
    "Holding breath",
    "Static only all day"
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
      "swapTo": "wall-angels"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "chin-tuck"
  ],
  "regressions": [
    "wall-angels"
  ],
  "alternatives": [
    "movement-prep",
    "nasal-breathing-walk"
  ],
  "prerequisites": [
    "Standing space"
  ]
} as MasterExercise;
