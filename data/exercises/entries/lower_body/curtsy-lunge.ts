import type { MasterExercise } from "../../../../types/masterExercise";

export const curtsyLunge: MasterExercise = {
  "version": 1,
  "id": "curtsy-lunge",
  "slug": "curtsy-lunge",
  "name": "Curtsy Lunge",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Lunge",
  "category": "strength",
  "equipment": [
    "dumbbell",
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "lunge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [],
  "transferScore": 55,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "glutes",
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
  "fatigueCost": 55,
  "recoveryCost": 45,
  "difficulty": 3,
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=2C-uNgKwPLE",
  "setup": [
    "Set up for Curtsy Lunge with stable base"
  ],
  "execution": [
    "Execute Curtsy Lunge with control and full intent"
  ],
  "coachingCues": [
    "Own lunge position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "hip"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "reverse-lunge"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "lateral-lunge"
  ],
  "regressions": [
    "reverse-lunge"
  ],
  "alternatives": [
    "split-squat"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
