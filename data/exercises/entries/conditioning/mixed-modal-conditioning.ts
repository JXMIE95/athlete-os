import type { MasterExercise } from "../../../../types/masterExercise";

export const mixedModalConditioning: MasterExercise = {
  "version": 1,
  "id": "mixed-modal-conditioning",
  "slug": "mixed-modal-conditioning",
  "name": "Mixed-Modal Conditioning",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Conditioning",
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
    "Set up for Mixed-Modal Conditioning with stable base"
  ],
  "execution": [
    "Execute Mixed-Modal Conditioning with control and full intent"
  ],
  "coachingCues": [
    "Rotate stations with purpose",
    "Maintain form under fatigue",
    "Pace first sessions conservatively"
  ],
  "commonMistakes": [
    "Going maximal day one",
    "Skipping warm-up transitions",
    "Poor movement quality late"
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
    "circuit-farmer-walk"
  ],
  "regressions": [
    "zone2-run"
  ],
  "alternatives": [
    "hyrox-simulation",
    "rower-zone2"
  ],
  "prerequisites": [
    "Zone 2 aerobic base"
  ]
} as MasterExercise;
