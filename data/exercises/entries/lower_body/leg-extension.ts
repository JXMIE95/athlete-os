import type { MasterExercise } from "../../../../types/masterExercise";

export const legExtension: MasterExercise = {
  "version": 1,
  "id": "leg-extension",
  "slug": "leg-extension",
  "name": "Leg Extension",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Quad",
  "category": "strength",
  "equipment": [
    "machine"
  ],
  "primaryGoal": "hypertrophy",
  "movementPattern": "squat",
  "movementIntent": [
    "build_muscle"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 78,
  "programming": {
    "repRange": "8-15",
    "setRange": "3-4",
    "tempo": "3-1-1-0",
    "rpe": "7-8",
    "rest": "60-90 sec",
    "frequency": "2×/week per muscle group"
  },
  "primaryMuscles": [
    "quads"
  ],
  "secondaryMuscles": [],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "ankle dorsiflexion",
    "hip flexion"
  ],
  "fatigueCost": 45,
  "recoveryCost": 35,
  "difficulty": 2,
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
  "videoUrl": "https://www.youtube.com/watch?v=YyvSfVjQeL0",
  "setup": [
    "Set up for Leg Extension with stable base"
  ],
  "execution": [
    "Execute Leg Extension with control and full intent"
  ],
  "coachingCues": [
    "Own squat position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Knees collapse inward",
    "Losing brace at bottom",
    "Good morning out of hole"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "goblet-squat"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "spanish-squat"
  ],
  "regressions": [
    "goblet-squat"
  ],
  "alternatives": [
    "split-squat"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
