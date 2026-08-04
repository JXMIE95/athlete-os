import type { MasterExercise } from "../../../../types/masterExercise";

export const hipAdductionMachine: MasterExercise = {
  "version": 1,
  "id": "hip-adduction-machine",
  "slug": "hip-adduction-machine",
  "name": "Hip Adduction Machine",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Accessory",
  "category": "strength",
  "equipment": [
    "machine"
  ],
  "primaryGoal": "hypertrophy",
  "movementPattern": "mobility",
  "movementIntent": [
    "build_muscle"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 55,
  "programming": {
    "repRange": "8-15",
    "setRange": "3-4",
    "tempo": "3-1-1-0",
    "rpe": "7-8",
    "rest": "60-90 sec",
    "frequency": "2×/week per muscle group"
  },
  "primaryMuscles": [
    "hip_flexors"
  ],
  "secondaryMuscles": [
    "glutes"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 30,
  "recoveryCost": 20,
  "difficulty": 1,
  "blueprints": [
    "athletic-foundation",
    "strength",
    "hypertrophy",
    "hybrid",
    "performance",
    "running",
    "hyrox",
    "fat-loss",
    "longevity"
  ],
  "sports": [
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Set up for Hip Adduction Machine with stable base"
  ],
  "execution": [
    "Execute Hip Adduction Machine with control and full intent"
  ],
  "coachingCues": [
    "Own locomotion position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "hip",
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "cossack-squat"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "copenhagen-plank"
  ],
  "regressions": [
    "cossack-squat"
  ],
  "alternatives": [
    "lateral-lunge"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
