import type { MasterExercise } from "../../../../types/masterExercise";

export const row500mRepeat: MasterExercise = {
  "version": 1,
  "id": "row-500m-repeat",
  "slug": "row-500m-repeat",
  "name": "Row 500m Repeat",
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
    "Set up for Row 500m Repeat with stable base"
  ],
  "execution": [
    "Execute Row 500m Repeat with control and full intent"
  ],
  "coachingCues": [
    "Negative split when possible",
    "Strong catch posture",
    "Full rest between 500s"
  ],
  "commonMistakes": [
    "Sprinting first 100m",
    "Rounding lumbar each stroke",
    "Rushing back on slide"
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
      "swapTo": "rower-interval"
    }
  ],
  "loadModifiers": [
    "No machine: use run or bike alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "row-2k-test"
  ],
  "regressions": [
    "rower-interval"
  ],
  "alternatives": [
    "rower-interval",
    "tempo-run"
  ],
  "prerequisites": [
    "Rower interval standard"
  ]
} as MasterExercise;
