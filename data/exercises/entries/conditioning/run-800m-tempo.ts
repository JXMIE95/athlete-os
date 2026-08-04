import type { MasterExercise } from "../../../../types/masterExercise";

export const run800mTempo: MasterExercise = {
  "version": 1,
  "id": "run-800m-tempo",
  "slug": "run-800m-tempo",
  "name": "Run 800m Tempo",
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
    "knee": "low",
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
    "Set up for Run 800m Tempo with stable base"
  ],
  "execution": [
    "Execute Run 800m Tempo with control and full intent"
  ],
  "coachingCues": [
    "Hold threshold pace 800m",
    "Strong posture final 200m",
    "Jog recovery between reps"
  ],
  "commonMistakes": [
    "First 200m too aggressive",
    "Standing recovery only",
    "Form collapsing at end"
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
      "swapTo": "tempo-run"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "tempo-sprint-conditioning"
  ],
  "regressions": [
    "tempo-run"
  ],
  "alternatives": [
    "tempo-run",
    "run-400m-repeat"
  ],
  "prerequisites": [
    "Tempo run standard"
  ]
} as MasterExercise;
