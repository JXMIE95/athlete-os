import type { MasterExercise } from "../../../../types/masterExercise";

export const inclineWalkZone2: MasterExercise = {
  "version": 1,
  "id": "incline-walk-zone2",
  "slug": "incline-walk-zone2",
  "name": "Incline Walk Zone 2",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Zone 2",
  "category": "conditioning",
  "equipment": [
    "bodyweight"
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
    "knee": "low",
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
    "Set up for Incline Walk Zone 2 with stable base"
  ],
  "execution": [
    "Execute Incline Walk Zone 2 with control and full intent"
  ],
  "coachingCues": [
    "Treadmill 5-12% or hill walk",
    "Upright posture arms swing",
    "Steady heart rate zone"
  ],
  "commonMistakes": [
    "Holding rails excessively",
    "Incline too steep day one",
    "Speed creeping up"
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
      "swapTo": "zone2-run"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "easy-spin-recovery"
  ],
  "regressions": [
    "zone2-run"
  ],
  "alternatives": [
    "recovery-walk",
    "ruck-march"
  ],
  "prerequisites": [
    "Zone 2 run standard"
  ]
} as MasterExercise;
