import type { MasterExercise } from "../../../../types/masterExercise";

export const tempoRun: MasterExercise = {
  "version": 1,
  "id": "tempo-run",
  "slug": "tempo-run",
  "name": "Tempo Run",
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
  "primaryQuality": "work_capacity",
  "secondaryQualities": [
    "endurance",
    "speed"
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
    "court"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Clear 20–30m for Tempo Run; full recovery between reps",
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume"
  ],
  "execution": [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone"
  ],
  "coachingCues": [
    "Comfortably hard sustained pace",
    "Breathing rhythmic not gasping",
    "Flat or gentle rolling route"
  ],
  "commonMistakes": [
    "Starting too fast",
    "Tempo becoming interval",
    "Skipping cool-down"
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
    "run-800m-tempo"
  ],
  "regressions": [
    "zone2-run"
  ],
  "alternatives": [
    "fartlek-run",
    "build-up-sprint"
  ],
  "prerequisites": [
    "Zone 2 run base"
  ],
  "assessmentProtocol": [
    "Screen: Zone 2 run base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: zone2-run if form breaks"
  ]
} as MasterExercise;
