import type { MasterExercise } from "../../../../types/masterExercise";

export const doubleKbJerk: MasterExercise = {
  "version": 1,
  "id": "double-kb-jerk",
  "slug": "double-kb-jerk",
  "name": "Double Kettlebell Jerk",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Olympic",
  "category": "power",
  "equipment": [
    "kettlebell"
  ],
  "primaryGoal": "power",
  "movementPattern": "push",
  "movementIntent": [
    "develop_power"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "power",
  "secondaryQualities": [
    "stability",
    "coordination"
  ],
  "transferScore": 52,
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
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 72,
  "recoveryCost": 62,
  "difficulty": 5,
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
    "develop_power"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Set up for Double Kettlebell Jerk with stable base"
  ],
  "execution": [
    "Execute Double Kettlebell Jerk with control and full intent"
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
      "swapTo": "kb-push-press"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "jerk"
  ],
  "regressions": [
    "kb-push-press"
  ],
  "alternatives": [
    "push-press"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
