import type { MasterExercise } from "../../../../types/masterExercise";

export const standingHamstringStretch: MasterExercise = {
  "version": 1,
  "id": "standing-hamstring-stretch",
  "slug": "standing-hamstring-stretch",
  "name": "Standing Hamstring Stretch",
  "aliases": [],
  "databaseCategory": "recovery",
  "subcategory": "Stretch",
  "category": "mobility",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
    "restore_recovery",
    "improve_mobility"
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
    "hamstrings"
  ],
  "secondaryMuscles": [
    "glutes"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 5,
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
    "restore_recovery",
    "improve_mobility"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=nWyx81AfTos",
  "setup": [
    "Set up for Standing Hamstring Stretch with stable base"
  ],
  "execution": [
    "Execute Standing Hamstring Stretch with control and full intent"
  ],
  "coachingCues": [
    "Own locomotion position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "jefferson-curl"
  ],
  "regressions": [
    "toe-touch-progression"
  ],
  "alternatives": [
    "squat-to-stand"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
