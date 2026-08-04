import type { MasterExercise } from "../../../../types/masterExercise";

export const assaultBikeInterval: MasterExercise = {
  "version": 1,
  "id": "assault-bike-interval",
  "slug": "assault-bike-interval",
  "name": "Assault Bike Interval",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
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
    "Set up for Assault Bike Interval with stable base"
  ],
  "execution": [
    "Execute Assault Bike Interval with control and full intent"
  ],
  "coachingCues": [
    "Max sustainable effort intervals",
    "Full passive recovery",
    "Drive with legs not arms"
  ],
  "commonMistakes": [
    "Pulling handles excessively",
    "Cutting rest short",
    "Puking pace on rep one"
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
      "swapTo": "bike-interval"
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
    "bike-interval"
  ],
  "alternatives": [
    "assault-bike-zone2",
    "sprint-interval-20s"
  ],
  "prerequisites": [
    "Bike interval standard"
  ]
} as MasterExercise;
