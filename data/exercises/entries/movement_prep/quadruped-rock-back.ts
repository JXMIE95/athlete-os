import type { MasterExercise } from "../../../../types/masterExercise";

export const quadrupedRockBack: MasterExercise = {
  "version": 1,
  "id": "quadruped-rock-back",
  "slug": "quadruped-rock-back",
  "name": "Quadruped Rock Back",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Mobility",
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Quadruped Rock Back with stable base"
  ],
  "execution": [
    "Execute Quadruped Rock Back with control and full intent"
  ],
  "coachingCues": [
    "Hips back to heels range",
    "Keep spine neutral",
    "Breathe at end range"
  ],
  "commonMistakes": [
    "Collapsing lumbar",
    "Forcing hips to heels",
    "Hands sliding forward"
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
      "swapTo": "cat-cow"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "childs-pose-rock"
  ],
  "regressions": [
    "cat-cow"
  ],
  "alternatives": [
    "deep-squat-hold",
    "90-90-hip-switch"
  ],
  "prerequisites": [
    "Quadruped position"
  ]
} as MasterExercise;
