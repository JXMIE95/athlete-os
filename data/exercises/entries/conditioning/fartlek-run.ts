import type { MasterExercise } from "../../../../types/masterExercise";

export const fartlekRun: MasterExercise = {
  "version": 1,
  "id": "fartlek-run",
  "slug": "fartlek-run",
  "name": "Fartlek Run",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Intervals",
  "category": "conditioning",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "sprint",
  "movementIntent": [
    "develop_capacity",
    "restore_recovery"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "speed",
  "secondaryQualities": [],
  "transferScore": 82,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
  },
  "primaryMuscles": [
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "core",
    "hamstrings"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 60,
  "recoveryCost": 45,
  "difficulty": 4,
  "blueprints": [
    "hybrid",
    "fat-loss",
    "running",
    "hyrox",
    "performance",
    "longevity"
  ],
  "sports": [
    "general",
    "running",
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Set up for Fartlek Run with stable base"
  ],
  "execution": [
    "Execute Fartlek Run with control and full intent"
  ],
  "coachingCues": [
    "Unstructured hard-easy surges",
    "Use landmarks for picks",
    "Stay relaxed between surges"
  ],
  "commonMistakes": [
    "Every surge maximal",
    "No easy segments",
    "Starting surges too early"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "run-400m-repeat"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "run-400m-repeat"
  ],
  "regressions": [
    "run-400m-repeat"
  ],
  "alternatives": [
    "tempo-run",
    "zone2-run"
  ],
  "prerequisites": [
    "400m repeat or tempo base"
  ]
} as MasterExercise;
