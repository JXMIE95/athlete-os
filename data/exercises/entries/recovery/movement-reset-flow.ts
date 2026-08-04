import type { MasterExercise } from "../../../../types/masterExercise";

export const movementResetFlow: MasterExercise = {
  "version": 1,
  "id": "movement-reset-flow",
  "slug": "movement-reset-flow",
  "name": "Movement Reset Flow",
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
    "Set up for Movement Reset Flow with stable base"
  ],
  "execution": [
    "Execute Movement Reset Flow with control and full intent"
  ],
  "coachingCues": [
    "5 min low intensity",
    "Nasal breathing",
    "Full body"
  ],
  "commonMistakes": [
    "High heart rate",
    "Skipping when fatigued",
    "Replacing main prep"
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
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "gentle-flow-reset"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "cat-cow-flow",
    "worlds-greatest-stretch"
  ],
  "prerequisites": [
    "Between training blocks"
  ]
} as MasterExercise;
