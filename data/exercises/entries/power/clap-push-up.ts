import type { MasterExercise } from "../../../../types/masterExercise";

export const clapPushUp: MasterExercise = {
  "version": 1,
  "id": "clap-push-up",
  "slug": "clap-push-up",
  "name": "Clap Push-Up",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Plyometrics",
  "category": "power",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "push",
  "movementIntent": [
    "develop_power",
    "develop_upper_force"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "power",
  "secondaryQualities": [
    "stability",
    "coordination"
  ],
  "transferScore": 55,
  "programming": {
    "repRange": "1-5",
    "setRange": "3-6",
    "tempo": "explosive intent",
    "rpe": "6-8",
    "rest": "2-4 min",
    "frequency": "2-3×/week when fresh"
  },
  "primaryMuscles": [
    "chest",
    "triceps"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 48,
  "recoveryCost": 38,
  "difficulty": 4,
  "blueprints": [
    "performance",
    "hybrid",
    "running",
    "athletic-foundation",
    "strength"
  ],
  "sports": [
    "general",
    "field",
    "court",
    "olympic"
  ],
  "missionCompatibility": [
    "develop_power",
    "develop_upper_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=cnyTQDSE884",
  "setup": [
    "Set up for Clap Push-Up with stable base"
  ],
  "execution": [
    "Execute Clap Push-Up with control and full intent"
  ],
  "coachingCues": [
    "Own push position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Ribs flare",
    "Elbows flare to 90°",
    "No scapular control"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "wrist"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 3,
      "swapTo": "med-ball-chest-pass"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "plyometric-push-up"
  ],
  "regressions": [
    "med-ball-chest-pass"
  ],
  "alternatives": [
    "feet-elevated-push-up"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
