import type { MasterExercise } from "../../../../types/masterExercise";

export const thrusterConditioning: MasterExercise = {
  "version": 1,
  "id": "thruster-conditioning",
  "slug": "thruster-conditioning",
  "name": "Thruster Conditioning",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Mixed Modal",
  "category": "conditioning",
  "equipment": [
    "barbell",
    "dumbbell"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_capacity",
    "develop_power"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 60,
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
    "shoulders"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "ankle dorsiflexion",
    "hip flexion"
  ],
  "fatigueCost": 68,
  "recoveryCost": 50,
  "difficulty": 4,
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
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "develop_power"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=rrJIyZGlK8c",
  "setup": [
    "Set up for Thruster Conditioning with stable base"
  ],
  "execution": [
    "Execute Thruster Conditioning with control and full intent"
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
    "knee",
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "devil-press"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "wall-ball"
  ],
  "regressions": [
    "devil-press"
  ],
  "alternatives": [
    "front-squat"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
