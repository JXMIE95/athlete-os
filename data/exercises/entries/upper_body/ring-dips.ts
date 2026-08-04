import type { MasterExercise } from "../../../../types/masterExercise";

export const ringDips: MasterExercise = {
  "version": 1,
  "id": "ring-dips",
  "slug": "ring-dips",
  "name": "Ring Dips",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Horizontal Push",
  "category": "strength",
  "equipment": [
    "rings"
  ],
  "primaryGoal": "strength",
  "movementPattern": "push",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "coordination"
  ],
  "transferScore": 72,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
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
  "fatigueCost": 65,
  "recoveryCost": 55,
  "difficulty": 4,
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
    "general"
  ],
  "missionCompatibility": [
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=-Mbr55h3BeQ",
  "setup": [
    "Set up for Ring Dips with stable base"
  ],
  "execution": [
    "Execute Ring Dips with control and full intent"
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
    "elbow"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 3,
      "swapTo": "ring-push-up"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "dips"
  ],
  "regressions": [
    "ring-push-up"
  ],
  "alternatives": [
    "muscle-up"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
