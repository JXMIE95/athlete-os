import type { MasterExercise } from "../../../../types/masterExercise";

export const ex9090HipSwitch: MasterExercise = {
  "version": 1,
  "id": "90-90-hip-switch",
  "slug": "90-90-hip-switch",
  "name": "90-90 Hip Switch",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Hip Mobility",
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
    "glutes",
    "hip_flexors"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "hip": "low",
    "knee": "low"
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
  "videoUrl": "https://www.youtube.com/watch?v=L_xrDAtykMI",
  "setup": [
    "Set up for 90-90 Hip Switch with stable base"
  ],
  "execution": [
    "Execute 90-90 Hip Switch with control and full intent"
  ],
  "coachingCues": [
    "Rotate hips without hands first",
    "Stay tall in front hip",
    "Control transitions"
  ],
  "commonMistakes": [
    "Using hands to yank hips",
    "Lumbar rounding",
    "Fast sloppy switches"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "hip"
  ],
  "painModifiers": [
    {
      "area": "hip",
      "action": "swap",
      "severity": 3,
      "swapTo": "hip-cars"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "90-90-breathing-drill"
  ],
  "regressions": [
    "hip-cars"
  ],
  "alternatives": [
    "pigeon-prep-stretch",
    "figure-four-glute-stretch"
  ],
  "prerequisites": [
    "90-90 position"
  ]
} as MasterExercise;
