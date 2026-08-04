import type { MasterExercise } from "../../../../types/masterExercise";

export const row2kTest: MasterExercise = {
  "version": 1,
  "id": "row-2k-test",
  "slug": "row-2k-test",
  "name": "Row 2k Test",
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
    "knee": "low",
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
    "Set up for Row 2k Test with stable base"
  ],
  "execution": [
    "Execute Row 2k Test with control and full intent"
  ],
  "coachingCues": [
    "Even split strategy",
    "Build through middle 1000m",
    "Final 250m controlled sprint"
  ],
  "commonMistakes": [
    "Going out too hard",
    "Grip failing at 1500m",
    "Skipping warm-up"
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
      "swapTo": "row-500m-repeat"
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
    "row-500m-repeat"
  ],
  "alternatives": [
    "row-500m-repeat",
    "hyrox-simulation"
  ],
  "prerequisites": [
    "500m repeat standard"
  ]
} as MasterExercise;
