import type { MasterExercise } from "../../../../types/masterExercise";

export const easySpinRecovery: MasterExercise = {
  "version": 1,
  "id": "easy-spin-recovery",
  "slug": "easy-spin-recovery",
  "name": "Easy Spin Recovery",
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
    "Set up for Easy Spin Recovery with stable base"
  ],
  "execution": [
    "Execute Easy Spin Recovery with control and full intent"
  ],
  "coachingCues": [
    "Very light resistance",
    "High cadence smooth circles",
    "Stay truly easy"
  ],
  "commonMistakes": [
    "Adding intervals",
    "Tension too high",
    "Gripping handlebars"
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
      "swapTo": "incline-walk-zone2"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "recovery-walk"
  ],
  "regressions": [
    "incline-walk-zone2"
  ],
  "alternatives": [
    "bike-zone2",
    "zone2-run"
  ],
  "prerequisites": [
    "Zone 2 incline or run base"
  ]
} as MasterExercise;
