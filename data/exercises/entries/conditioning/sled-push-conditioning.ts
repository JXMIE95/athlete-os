import type { MasterExercise } from "../../../../types/masterExercise";

export const sledPushConditioning: MasterExercise = {
  "version": 1,
  "id": "sled-push-conditioning",
  "slug": "sled-push-conditioning",
  "name": "Sled Push (Conditioning)",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Conditioning",
  "category": "conditioning",
  "equipment": [
    "sled"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_capacity",
    "develop_lower_force"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 81,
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
    "glutes"
  ],
  "secondaryMuscles": [
    "calves",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 58,
  "recoveryCost": 42,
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
    "running",
    "field",
    "team",
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "develop_lower_force"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Clear 20–30m for Sled Push (Conditioning); full recovery between reps",
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume"
  ],
  "execution": [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone"
  ],
  "coachingCues": [
    "Low hips",
    "Drive through toes",
    "Moderate load for distance"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "backward-sled-drag"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "prowler-push",
    "sled-sprint"
  ],
  "regressions": [
    "backward-sled-drag",
    "sled-march"
  ],
  "alternatives": [
    "prowler-push",
    "forward-sled-drag"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ],
  "assessmentProtocol": [
    "Screen: Pain-free ROM",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: backward-sled-drag if form breaks"
  ]
} as MasterExercise;
