import type { MasterExercise } from "../../../../types/masterExercise";

export const hipFlexorRecoveryStretch: MasterExercise = {
  "version": 1,
  "id": "hip-flexor-recovery-stretch",
  "slug": "hip-flexor-recovery-stretch",
  "name": "Hip Flexor Recovery Stretch",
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Hip Flexor Recovery Stretch with stable base"
  ],
  "execution": [
    "Execute Hip Flexor Recovery Stretch with control and full intent"
  ],
  "coachingCues": [
    "Long easy holds",
    "Glute on back leg",
    "60-90s"
  ],
  "commonMistakes": [
    "Aggressive bounce",
    "Knee pain",
    "Cold static before sprint"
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
      "swapTo": "couch-stretch-prep"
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
    "couch-stretch-prep"
  ],
  "alternatives": [
    "recovery-walk",
    "90-90-hip-switch"
  ],
  "prerequisites": [
    "No acute hip flexor strain"
  ]
} as MasterExercise;
