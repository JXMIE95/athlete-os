import type { MasterExercise } from "../../../../types/masterExercise";

export const bikeInterval: MasterExercise = {
  "version": 1,
  "id": "bike-interval",
  "slug": "bike-interval",
  "name": "Bike Interval",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Bike",
  "category": "conditioning",
  "equipment": [
    "bike"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_capacity",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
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
  "fatigueCost": 45,
  "recoveryCost": 34,
  "difficulty": 3,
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
    "field",
    "team",
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Set up for Bike Interval with stable base"
  ],
  "execution": [
    "Execute Bike Interval with control and full intent"
  ],
  "coachingCues": [
    "Hard intervals full recovery",
    "Same cadence each rep",
    "Track watts or RPM"
  ],
  "commonMistakes": [
    "Insufficient rest between",
    "Form breaking at end",
    "Starting too aggressive"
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
      "swapTo": "assault-bike-zone2"
    }
  ],
  "loadModifiers": [
    "No machine: use run or bike alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "assault-bike-interval"
  ],
  "regressions": [
    "assault-bike-zone2"
  ],
  "alternatives": [
    "bike-zone2",
    "sprint-interval-30-30"
  ],
  "prerequisites": [
    "Assault bike zone 2 base"
  ]
} as MasterExercise;
