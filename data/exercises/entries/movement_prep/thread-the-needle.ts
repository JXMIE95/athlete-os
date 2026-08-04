import type { MasterExercise } from "../../../../types/masterExercise";

export const threadTheNeedle: MasterExercise = {
  "version": 1,
  "id": "thread-the-needle",
  "slug": "thread-the-needle",
  "name": "Thread the Needle",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Thoracic Mobility",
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
    "back"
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
    "Set up for Thread the Needle with stable base"
  ],
  "execution": [
    "Execute Thread the Needle with control and full intent"
  ],
  "coachingCues": [
    "Reach under with shoulder down",
    "Rotate through upper back",
    "Pause at end"
  ],
  "commonMistakes": [
    "Hips shifting",
    "Neck cranking",
    "Rushing reps"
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
      "swapTo": "quadruped-rock-back"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "open-book-stretch"
  ],
  "regressions": [
    "quadruped-rock-back"
  ],
  "alternatives": [
    "cat-cow",
    "prone-scorpion"
  ],
  "prerequisites": [
    "Quadruped tolerance"
  ]
} as MasterExercise;
