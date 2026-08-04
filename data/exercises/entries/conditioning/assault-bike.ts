import type { MasterExercise } from "../../../../types/masterExercise";

export const assaultBike: MasterExercise = {
  "version": 1,
  "id": "assault-bike",
  "slug": "assault-bike",
  "name": "Assault Bike",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Conditioning",
  "category": "conditioning",
  "equipment": [
    "bike"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_capacity"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 60,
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
    "glutes"
  ],
  "secondaryMuscles": [
    "calves",
    "shoulders"
  ],
  "jointStress": {
    "knee": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 40,
  "recoveryCost": 30,
  "difficulty": 2,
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
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Set up for Assault Bike with stable base"
  ],
  "execution": [
    "Execute Assault Bike with control and full intent"
  ],
  "coachingCues": [
    "Stay nasal if possible",
    "Smooth cadence over sprinting early",
    "Monitor heart rate in zone 2"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "incline-walk-zone2"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "assault-bike-interval",
    "bike-interval"
  ],
  "regressions": [
    "incline-walk-zone2",
    "rower-zone2"
  ],
  "alternatives": [
    "assault-bike-zone2",
    "bike-zone2"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
