import type { MasterExercise } from "../../../../types/masterExercise";

export const buildUpSprint: MasterExercise = {
  "version": 1,
  "id": "build-up-sprint",
  "slug": "build-up-sprint",
  "name": "Build-Up Sprint",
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
  "transferScore": 84,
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Clear 20–30m for Build-Up Sprint; full recovery between reps",
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume"
  ],
  "execution": [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone"
  ],
  "coachingCues": [
    "Gradual rise to max speed",
    "Relaxed face and hands",
    "Hold top speed briefly"
  ],
  "commonMistakes": [
    "Sprinting max from first step",
    "Tensing shoulders",
    "Decelerating before programmed distance"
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
    "10m-sprint",
    "zone2-run"
  ],
  "prerequisites": [
    "Tempo run aerobic base"
  ],
  "assessmentProtocol": [
    "Screen: Tempo run aerobic base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: tempo-run if form breaks"
  ]
} as MasterExercise;
