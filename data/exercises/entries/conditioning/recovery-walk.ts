import type { MasterExercise } from "../../../../types/masterExercise";

export const recoveryWalk: MasterExercise = {
  "version": 1,
  "id": "recovery-walk",
  "slug": "recovery-walk",
  "name": "Recovery Walk",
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
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 90,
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
    "team",
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Clear 20–30m for Recovery Walk; full recovery between reps",
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume"
  ],
  "execution": [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone"
  ],
  "coachingCues": [
    "Easy nasal pace",
    "Relaxed shoulders",
    "20-40 min active recovery"
  ],
  "commonMistakes": [
    "Turning into brisk walk",
    "Phone posture collapsing",
    "Skipping after hard sessions"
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
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "zone2-run"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "easy-spin-recovery",
    "incline-walk-zone2"
  ],
  "prerequisites": [
    "Post-session or low readiness"
  ],
  "assessmentProtocol": [
    "Screen: Post-session or low readiness",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: movement-prep if form breaks"
  ]
} as MasterExercise;
