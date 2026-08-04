import type { MasterExercise } from "../../../../types/masterExercise";

export const sprintInterval20s: MasterExercise = {
  "version": 1,
  "id": "sprint-interval-20s",
  "slug": "sprint-interval-20s",
  "name": "Sprint Interval 20s",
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
    "knee": "moderate",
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
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Set up for Sprint Interval 20s with stable base"
  ],
  "execution": [
    "Execute Sprint Interval 20s with control and full intent"
  ],
  "coachingCues": [
    "Max sustainable 20 sec",
    "Walk or stand recovery",
    "Quality over rep count"
  ],
  "commonMistakes": [
    "Starting too fast rep one",
    "Insufficient recovery",
    "Form breakdown at end"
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
      "swapTo": "sprint-interval-30-30"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "hill-sprint-interval"
  ],
  "regressions": [
    "sprint-interval-30-30"
  ],
  "alternatives": [
    "10m-sprint",
    "sprint-interval-30-30"
  ],
  "prerequisites": [
    "30/30 interval standard"
  ]
} as MasterExercise;
