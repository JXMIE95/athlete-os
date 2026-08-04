import type { MasterExercise } from "../../../../types/masterExercise";

export const rowerInterval: MasterExercise = {
  "version": 1,
  "id": "rower-interval",
  "slug": "rower-interval",
  "name": "Rower Interval",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Row",
  "category": "conditioning",
  "equipment": [
    "machine"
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
  "videoUrl": "https://www.youtube.com/watch?v=GZbfZ033f74",
  "setup": [
    "Set up for Rower Interval with stable base"
  ],
  "execution": [
    "Execute Rower Interval with control and full intent"
  ],
  "coachingCues": [
    "Hard strokes then full rest",
    "Same split each interval",
    "Explode with legs first"
  ],
  "commonMistakes": [
    "Shortening stroke under fatigue",
    "Insufficient rest",
    "Grip failing before legs"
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
      "swapTo": "rower-zone2"
    }
  ],
  "loadModifiers": [
    "No machine: use run or bike alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "row-500m-repeat"
  ],
  "regressions": [
    "rower-zone2"
  ],
  "alternatives": [
    "rower-zone2",
    "row-2k-test"
  ],
  "prerequisites": [
    "Rower zone 2 standard"
  ]
} as MasterExercise;
