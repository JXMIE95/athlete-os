import type { MasterExercise } from "../../../../types/masterExercise";

export const toeYoga: MasterExercise = {
  "version": 1,
  "id": "toe-yoga",
  "slug": "toe-yoga",
  "name": "Toe Yoga",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Foot",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "mobility",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 76,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "calves"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 18,
  "recoveryCost": 15,
  "difficulty": 3,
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
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Toe Yoga with stable base"
  ],
  "execution": [
    "Execute Toe Yoga with control and full intent"
  ],
  "coachingCues": [
    "Isolate big toe lifts",
    "Keep other toes down",
    "Alternate sides slowly"
  ],
  "commonMistakes": [
    "Whole foot moving",
    "Forcing cramping",
    "Skipping strength work"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "ankle",
      "action": "swap",
      "severity": 4,
      "swapTo": "short-foot-drill"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "short-foot-drill"
  ],
  "regressions": [
    "short-foot-drill"
  ],
  "alternatives": [
    "foot-intrinsic-raise",
    "short-foot-drill"
  ],
  "prerequisites": [
    "Short foot drill standard"
  ]
} as MasterExercise;
