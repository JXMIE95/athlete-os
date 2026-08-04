import type { MasterExercise } from "../../../../types/masterExercise";

export const assaultBikeZone2: MasterExercise = {
  "version": 1,
  "id": "assault-bike-zone2",
  "slug": "assault-bike-zone2",
  "name": "Assault Bike Zone 2",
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
  "movementComplexity": 3,
  "skillLevel": 3,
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
    "hyrox",
    "combat"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Clear 20–30m for Assault Bike Zone 2; full recovery between reps",
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume"
  ],
  "execution": [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone"
  ],
  "coachingCues": [
    "Smooth pedal stroke",
    "Moderate fan resistance",
    "Hold steady output 20+ min"
  ],
  "commonMistakes": [
    "Grip death on handles",
    "Spiking watts every minute",
    "Hunched shoulders"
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
      "swapTo": "bike-zone2"
    }
  ],
  "loadModifiers": [
    "No machine: use run or bike alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "bike-interval"
  ],
  "regressions": [
    "bike-zone2"
  ],
  "alternatives": [
    "bike-zone2",
    "assault-bike-interval"
  ],
  "prerequisites": [
    "Bike zone 2 standard"
  ],
  "assessmentProtocol": [
    "Screen: Bike zone 2 standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: bike-zone2 if form breaks"
  ]
} as MasterExercise;
