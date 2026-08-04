import type { MasterExercise } from "../../../../types/masterExercise";

export const lateralBandWalk: MasterExercise = {
  "version": 1,
  "id": "lateral-band-walk",
  "slug": "lateral-band-walk",
  "name": "Lateral Band Walk",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Activation",
  "category": "warmup",
  "equipment": [
    "none"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "locomotion",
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Lateral Band Walk with stable base"
  ],
  "execution": [
    "Execute Lateral Band Walk with control and full intent"
  ],
  "coachingCues": [
    "Sit hips slightly back",
    "Lead with knee not foot",
    "Constant band tension"
  ],
  "commonMistakes": [
    "Valgus collapse",
    "Standing too tall",
    "Short choppy steps only"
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
      "swapTo": "miniband-lateral-walk"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "monster-walk-forward"
  ],
  "regressions": [
    "miniband-lateral-walk"
  ],
  "alternatives": [
    "miniband-clamshell",
    "cossack-squat"
  ],
  "prerequisites": [
    "Band placement set"
  ]
} as MasterExercise;
