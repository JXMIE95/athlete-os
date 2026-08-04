import type { MasterExercise } from "../../../../types/masterExercise";

export const hipCars: MasterExercise = {
  "version": 1,
  "id": "hip-cars",
  "slug": "hip-cars",
  "name": "Hip CARs",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Joint Preparation",
  "category": "warmup",
  "equipment": [
    "bodyweight"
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
  "transferScore": 92,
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=L_xrDAtykMI",
  "setup": [
    "Slow nasal breathing throughout Hip CARs",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Hip CARs",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Slow circles at hip socket",
    "Trunk stays quiet",
    "Own end range"
  ],
  "commonMistakes": [
    "Using momentum",
    "Flexing spine",
    "Skipping internal rotation"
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
      "swapTo": "standing-hip-cars"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "90-90-hip-switch"
  ],
  "regressions": [
    "standing-hip-cars"
  ],
  "alternatives": [
    "ankle-cars",
    "deep-squat-hold"
  ],
  "prerequisites": [
    "Single-leg balance assist OK"
  ],
  "assessmentProtocol": [
    "Screen: Single-leg balance assist OK",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: standing-hip-cars if form breaks"
  ]
} as MasterExercise;
