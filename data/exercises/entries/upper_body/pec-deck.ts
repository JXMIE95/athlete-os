import type { MasterExercise } from "../../../../types/masterExercise";

export const pecDeck: MasterExercise = {
  "version": 1,
  "id": "pec-deck",
  "slug": "pec-deck",
  "name": "Pec Deck",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Horizontal Push",
  "category": "strength",
  "equipment": [
    "machine"
  ],
  "primaryGoal": "hypertrophy",
  "movementPattern": "push",
  "movementIntent": [
    "build_muscle"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "coordination"
  ],
  "transferScore": 72,
  "programming": {
    "repRange": "8-15",
    "setRange": "3-4",
    "tempo": "3-1-1-0",
    "rpe": "7-8",
    "rest": "60-90 sec",
    "frequency": "2×/week per muscle group"
  },
  "primaryMuscles": [
    "chest"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 38,
  "recoveryCost": 28,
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
    "general"
  ],
  "missionCompatibility": [
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=-Mbr55h3BeQ",
  "setup": [
    "Set up for Pec Deck with stable base"
  ],
  "execution": [
    "Execute Pec Deck with control and full intent"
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
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 3,
      "swapTo": "dumbbell-fly"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "cable-fly"
  ],
  "regressions": [
    "dumbbell-fly"
  ],
  "alternatives": [
    "push-up"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
