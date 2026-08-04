import type { MasterExercise } from "../../../../types/masterExercise";

export const kneeCars: MasterExercise = {
  "version": 1,
  "id": "knee-cars",
  "slug": "knee-cars",
  "name": "Knee CARs",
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
  "videoUrl": "https://www.youtube.com/watch?v=3igyh6eqGvc",
  "setup": [
    "Set up for Knee CARs with stable base"
  ],
  "execution": [
    "Execute Knee CARs with control and full intent"
  ],
  "coachingCues": [
    "Rotate tibia under control",
    "No valgus on rotation",
    "Low fatigue"
  ],
  "commonMistakes": [
    "Rotating with foot fixed wrong",
    "Painful meniscus forcing",
    "High volume"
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
      "swapTo": "wall-sit"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "spanish-squat"
  ],
  "regressions": [
    "wall-sit"
  ],
  "alternatives": [
    "patellar-isometric",
    "sit-to-stand"
  ],
  "prerequisites": [
    "Seated or standing support"
  ]
} as MasterExercise;
