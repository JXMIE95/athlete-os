import type { MasterExercise } from "../../../../types/masterExercise";

export const calfRaise: MasterExercise = {
  "version": 1,
  "id": "calf-raise",
  "slug": "calf-raise",
  "name": "Bodyweight Calf Raise",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Calf",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_lower_force"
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
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "calves"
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
  "fatigueCost": 25,
  "recoveryCost": 20,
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
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for Bodyweight Calf Raise with stable base"
  ],
  "execution": [
    "Execute Bodyweight Calf Raise with control and full intent"
  ],
  "coachingCues": [
    "Controlled tempo",
    "Full range of motion",
    "Brace core"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Loss of position"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "seated-calf-raise",
    "soleus-raise"
  ],
  "regressions": [
    "calf-stretch",
    "soleus-raise"
  ],
  "alternatives": [
    "soleus-raise",
    "tibialis-raise"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
