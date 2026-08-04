import type { MasterExercise } from "../../../../types/masterExercise";

export const bikeZone2: MasterExercise = {
  "version": 1,
  "id": "bike-zone2",
  "slug": "bike-zone2",
  "name": "Bike Zone 2",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Bike",
  "category": "conditioning",
  "equipment": [
    "bike"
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
    "hyrox",
    "court"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Clear 20–30m for Bike Zone 2; full recovery between reps",
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume"
  ],
  "execution": [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone"
  ],
  "coachingCues": [
    "Steady conversational pace",
    "Cadence 80-90 rpm",
    "Stay nasal when possible"
  ],
  "commonMistakes": [
    "Drifting into tempo",
    "Too low resistance",
    "Bouncing in saddle"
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
    "assault-bike-zone2"
  ],
  "regressions": [
    "zone2-run"
  ],
  "alternatives": [
    "easy-spin-recovery",
    "rower-zone2"
  ],
  "prerequisites": [
    "Zone 2 run or walk base"
  ],
  "assessmentProtocol": [
    "Screen: Zone 2 run or walk base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: zone2-run if form breaks"
  ]
} as MasterExercise;
