import type { MasterExercise } from "../../../../types/masterExercise";

export const seatedCalfRaise: MasterExercise = {
  "version": 1,
  "id": "seated-calf-raise",
  "slug": "seated-calf-raise",
  "name": "Seated Calf Raise",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Calf",
  "category": "strength",
  "equipment": [
    "machine"
  ],
  "primaryGoal": "strength",
  "movementPattern": "step",
  "movementIntent": [
    "build_muscle",
    "develop_capacity"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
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
    "calves"
  ],
  "secondaryMuscles": [],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 32,
  "recoveryCost": 22,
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
    "build_muscle",
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for Seated Calf Raise with stable base"
  ],
  "execution": [
    "Execute Seated Calf Raise with control and full intent"
  ],
  "coachingCues": [
    "Own step position before adding load",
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
    "ankle",
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "soleus-raise"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "standing-calf-raise"
  ],
  "regressions": [
    "soleus-raise"
  ],
  "alternatives": [
    "achilles-isometric"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
