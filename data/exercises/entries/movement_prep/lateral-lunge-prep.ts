import type { MasterExercise } from "../../../../types/masterExercise";

export const lateralLungePrep: MasterExercise = {
  "version": 1,
  "id": "lateral-lunge-prep",
  "slug": "lateral-lunge-prep",
  "name": "Lateral Lunge Prep",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Coordination",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "lunge",
  "movementIntent": [
    "improve_mobility"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "mobility",
  "secondaryQualities": [],
  "transferScore": 52,
  "programming": {
    "repRange": "5-12",
    "setRange": "2-4",
    "tempo": "slow owned ROM",
    "rpe": "4-6",
    "rest": "30-60 sec",
    "frequency": "daily or pre-session"
  },
  "primaryMuscles": [
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 12,
  "recoveryCost": 6,
  "difficulty": 2,
  "blueprints": [
    "athletic-foundation",
    "longevity",
    "return-to-sport",
    "running",
    "hybrid",
    "strength",
    "performance"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "improve_mobility"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=2C-uNgKwPLE",
  "setup": [
    "Set up for Lateral Lunge Prep with stable base"
  ],
  "execution": [
    "Execute Lateral Lunge Prep with control and full intent"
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
      "swapTo": "cossack-squat"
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
    "cossack-squat"
  ],
  "alternatives": [
    "split-squat"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
