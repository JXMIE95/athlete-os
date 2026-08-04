import type { MasterExercise } from "../../../../types/masterExercise";

export const snatchBalance: MasterExercise = {
  "version": 1,
  "id": "snatch-balance",
  "slug": "snatch-balance",
  "name": "Snatch Balance",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Olympic",
  "category": "power",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "power",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "power",
  "secondaryQualities": [
    "stability",
    "balance"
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
  "fatigueCost": 70,
  "recoveryCost": 60,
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
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=uUeV3LwisDI",
  "setup": [
    "Set up for Snatch Balance with stable base"
  ],
  "execution": [
    "Execute Snatch Balance with control and full intent"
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
    "shoulder",
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "hang-power-clean"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "overhead-squat"
  ],
  "regressions": [
    "hang-power-clean"
  ],
  "alternatives": [
    "power-snatch"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
