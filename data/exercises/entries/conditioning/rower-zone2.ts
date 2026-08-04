import type { MasterExercise } from "../../../../types/masterExercise";

export const rowerZone2: MasterExercise = {
  "version": 1,
  "id": "rower-zone2",
  "slug": "rower-zone2",
  "name": "Rower Zone 2",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "work_capacity",
  "secondaryQualities": [
    "endurance"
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
    "hyrox",
    "field"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=GZbfZ033f74",
  "setup": [
    "Clear 20–30m for Rower Zone 2; full recovery between reps",
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume"
  ],
  "execution": [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone"
  ],
  "coachingCues": [
    "Damper 4-6 for steady work",
    "1:2 drive-recovery ratio",
    "Legs-core-arms sequence"
  ],
  "commonMistakes": [
    "Arms pulling early",
    "Hunched upper back",
    "Rushing recovery"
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
    "No machine: use run or bike alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "rower-interval"
  ],
  "regressions": [
    "zone2-run"
  ],
  "alternatives": [
    "bike-zone2",
    "ski-erg-zone2"
  ],
  "prerequisites": [
    "Zone 2 aerobic base"
  ],
  "assessmentProtocol": [
    "Screen: Zone 2 aerobic base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: zone2-run if form breaks"
  ]
} as MasterExercise;
