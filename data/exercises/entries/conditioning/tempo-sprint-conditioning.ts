import type { MasterExercise } from "../../../../types/masterExercise";

export const tempoSprintConditioning: MasterExercise = {
  "version": 1,
  "id": "tempo-sprint-conditioning",
  "slug": "tempo-sprint-conditioning",
  "name": "Tempo Sprint Conditioning",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Tempo",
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
  "movementComplexity": 4,
  "skillLevel": 4,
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
  "fatigueCost": 60,
  "recoveryCost": 45,
  "difficulty": 4,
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
    "Set up for Tempo Sprint Conditioning with stable base"
  ],
  "execution": [
    "Execute Tempo Sprint Conditioning with control and full intent"
  ],
  "coachingCues": [
    "Alternate tempo and short sprints",
    "Full recovery between sprints",
    "Maintain form under fatigue"
  ],
  "commonMistakes": [
    "Sprints too long",
    "Insufficient rest",
    "Dropping tempo pace early"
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
      "swapTo": "run-800m-tempo"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "build-up-sprint"
  ],
  "regressions": [
    "run-800m-tempo"
  ],
  "alternatives": [
    "tempo-run",
    "sprint-interval-30-30"
  ],
  "prerequisites": [
    "800m tempo standard"
  ]
} as MasterExercise;
