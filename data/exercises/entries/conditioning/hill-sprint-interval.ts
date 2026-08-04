import type { MasterExercise } from "../../../../types/masterExercise";

export const hillSprintInterval: MasterExercise = {
  "version": 1,
  "id": "hill-sprint-interval",
  "slug": "hill-sprint-interval",
  "name": "Hill Sprint Interval",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "speed",
  "secondaryQualities": [],
  "transferScore": 87,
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
  "fatigueCost": 70,
  "recoveryCost": 53,
  "difficulty": 5,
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
    "Set up for Hill Sprint Interval with stable base"
  ],
  "execution": [
    "Execute Hill Sprint Interval with control and full intent"
  ],
  "coachingCues": [
    "Drive knees on incline",
    "Walk down full recovery",
    "Same hill each rep"
  ],
  "commonMistakes": [
    "Hill too steep early",
    "Jogging down recovery",
    "Overstriding uphill"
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
      "swapTo": "sprint-interval-20s"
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
    "sprint-interval-20s"
  ],
  "alternatives": [
    "hill-sprint",
    "sprint-interval-20s"
  ],
  "prerequisites": [
    "Flat sprint interval base"
  ]
} as MasterExercise;
