import type { MasterExercise } from "../../../../types/masterExercise";

export const dbCleanAndPress: MasterExercise = {
  "version": 1,
  "id": "db-clean-and-press",
  "slug": "db-clean-and-press",
  "name": "Dumbbell Clean and Press",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Olympic",
  "category": "power",
  "equipment": [
    "dumbbell"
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
    "shoulders",
    "quads"
  ],
  "secondaryMuscles": [
    "glutes"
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
  "videoUrl": "https://www.youtube.com/watch?v=7vhuahWr6Lc",
  "setup": [
    "Set up for Dumbbell Clean and Press with stable base"
  ],
  "execution": [
    "Execute Dumbbell Clean and Press with control and full intent"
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
      "swapTo": "landmine-press"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "push-press"
  ],
  "regressions": [
    "kb-clean"
  ],
  "alternatives": [
    "landmine-press"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
