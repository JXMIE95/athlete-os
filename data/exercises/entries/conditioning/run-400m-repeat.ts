import type { MasterExercise } from "../../../../types/masterExercise";

export const run400mRepeat: MasterExercise = {
  "version": 1,
  "id": "run-400m-repeat",
  "slug": "run-400m-repeat",
  "name": "Run 400m Repeat",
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
    "Set up for Run 400m Repeat with stable base"
  ],
  "execution": [
    "Execute Run 400m Repeat with control and full intent"
  ],
  "coachingCues": [
    "Even or negative splits",
    "Tall posture through turn",
    "Full rest between reps"
  ],
  "commonMistakes": [
    "Going out too fast",
    "Cutting rest short",
    "Tight turns wasting energy"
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
      "swapTo": "hill-sprint-interval"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "fartlek-run"
  ],
  "regressions": [
    "hill-sprint-interval"
  ],
  "alternatives": [
    "tempo-run",
    "sprint-interval-20s"
  ],
  "prerequisites": [
    "Hill or flat interval base"
  ]
} as MasterExercise;
