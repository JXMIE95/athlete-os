import type { MasterExercise } from "../../../../types/masterExercise";

export const zone2Run: MasterExercise = {
  "version": 1,
  "id": "zone2-run",
  "slug": "zone2-run",
  "name": "Zone 2 Run",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "work_capacity",
  "secondaryQualities": [
    "endurance",
    "robustness"
  ],
  "transferScore": 92,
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
  "fatigueCost": 35,
  "recoveryCost": 26,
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
    "court",
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Flat route or treadmill; HR monitor if available",
    "Target: conversational pace — nasal breathing possible",
    "20–45 min continuous or 2×15 min blocks"
  ],
  "execution": [
    "Start 5 min easy — find sustainable rhythm",
    "Stay in zone 2: RPE 5–6, can hold conversation",
    "Cool down 3–5 min walk"
  ],
  "coachingCues": [
    "Conversational pace throughout",
    "Nasal breathing when possible",
    "Consistent easy effort 30+ min"
  ],
  "commonMistakes": [
    "Drifting into tempo",
    "Starting too fast",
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
      "swapTo": "recovery-walk"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "incline-walk-zone2"
  ],
  "regressions": [
    "recovery-walk"
  ],
  "alternatives": [
    "easy-spin-recovery",
    "bike-zone2"
  ],
  "prerequisites": [
    "Pain-free walking base"
  ],
  "assessmentProtocol": [
    "Screen: 10 min walk without pain",
    "Pass: HR stable, no joint pain >3/10",
    "Regress: bike-zone2 or recovery-walk"
  ]
} as MasterExercise;
