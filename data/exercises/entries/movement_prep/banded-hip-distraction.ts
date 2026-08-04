import type { MasterExercise } from "../../../../types/masterExercise";

export const bandedHipDistraction: MasterExercise = {
  "version": 1,
  "id": "banded-hip-distraction",
  "slug": "banded-hip-distraction",
  "name": "Banded Hip Distraction",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Hip Mobility",
  "category": "warmup",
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Banded Hip Distraction with stable base"
  ],
  "execution": [
    "Execute Banded Hip Distraction with control and full intent"
  ],
  "coachingCues": [
    "Band in hip crease",
    "Posterior tilt",
    "Oscillate gently"
  ],
  "commonMistakes": [
    "Band on sensitive area",
    "Max distraction force",
    "No active control after"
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
      "swapTo": "pigeon-prep-stretch"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "half-kneeling-hip-flexor-mob"
  ],
  "regressions": [
    "pigeon-prep-stretch"
  ],
  "alternatives": [
    "cossack-squat",
    "deep-lunge-hip-mob"
  ],
  "prerequisites": [
    "Band anchor secure"
  ]
} as MasterExercise;
