import type { MasterExercise } from "../../../../types/masterExercise";

export const couchStretch: MasterExercise = {
  "version": 1,
  "id": "couch-stretch",
  "slug": "couch-stretch",
  "name": "Couch Stretch",
  "aliases": [],
  "databaseCategory": "recovery",
  "subcategory": "Mobility",
  "category": "mobility",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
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
    "hip_flexors",
    "quads"
  ],
  "secondaryMuscles": [
    "glutes"
  ],
  "jointStress": {
    "knee": "moderate",
    "hip": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 10,
  "recoveryCost": 5,
  "difficulty": 2,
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
    "Set up for Couch Stretch with stable base"
  ],
  "execution": [
    "Execute Couch Stretch with control and full intent"
  ],
  "coachingCues": [
    "Back foot elevated",
    "Posterior pelvic tilt",
    "Breathe into stretch"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "hip"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "half-kneeling-hip-flexor"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "loaded-atg-split-squat",
    "prone-split-squat"
  ],
  "regressions": [
    "half-kneeling-hip-flexor",
    "seated-90-90"
  ],
  "alternatives": [
    "half-kneeling-hip-flexor",
    "worlds-greatest-stretch"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
