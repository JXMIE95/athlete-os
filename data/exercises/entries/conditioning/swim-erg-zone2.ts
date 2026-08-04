import type { MasterExercise } from "../../../../types/masterExercise";

export const swimErgZone2: MasterExercise = {
  "version": 1,
  "id": "swim-erg-zone2",
  "slug": "swim-erg-zone2",
  "name": "Swim Erg / Pool Conditioning",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Conditioning",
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
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 60,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
  },
  "primaryMuscles": [
    "back",
    "shoulders"
  ],
  "secondaryMuscles": [
    "core",
    "triceps"
  ],
  "jointStress": {
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 30,
  "recoveryCost": 20,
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
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=GZbfZ033f74",
  "setup": [
    "Set up for Swim Erg / Pool Conditioning with stable base"
  ],
  "execution": [
    "Execute Swim Erg / Pool Conditioning with control and full intent"
  ],
  "coachingCues": [
    "Long strokes",
    "Steady pace",
    "Low impact option"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "rower-interval",
    "zone2-run"
  ],
  "regressions": [
    "incline-walk-zone2"
  ],
  "alternatives": [
    "rower-zone2",
    "ski-erg-zone2"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
