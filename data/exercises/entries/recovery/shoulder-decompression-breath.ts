import type { MasterExercise } from "../../../../types/masterExercise";

export const shoulderDecompressionBreath: MasterExercise = {
  "version": 1,
  "id": "shoulder-decompression-breath",
  "slug": "shoulder-decompression-breath",
  "name": "Shoulder Decompression Breath",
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
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Shoulder Decompression Breath with stable base"
  ],
  "execution": [
    "Execute Shoulder Decompression Breath with control and full intent"
  ],
  "coachingCues": [
    "Reach long on exhale",
    "Ribs down",
    "8-10 breaths"
  ],
  "commonMistakes": [
    "Hyperextending lumbar",
    "Painful elevation",
    "Heavy band work same session"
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
      "swapTo": "parasympathetic-breathing"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "band-pull-apart"
  ],
  "regressions": [
    "parasympathetic-breathing"
  ],
  "alternatives": [
    "dead-hang-prep",
    "wall-slide"
  ],
  "prerequisites": [
    "Overhead sensitivity OK"
  ]
} as MasterExercise;
