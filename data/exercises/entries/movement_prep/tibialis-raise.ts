import type { MasterExercise } from "../../../../types/masterExercise";

export const tibialisRaise: MasterExercise = {
  "version": 1,
  "id": "tibialis-raise",
  "slug": "tibialis-raise",
  "name": "Tibialis Raise",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Calf",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "mobility",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 79,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "calves"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 18,
  "recoveryCost": 15,
  "difficulty": 3,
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
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Slow nasal breathing throughout Tibialis Raise",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Tibialis Raise",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Toes up high",
    "Control lowering",
    "Back against wall support"
  ],
  "commonMistakes": [
    "Using momentum",
    "Knees extending",
    "Too many reps early"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "ankle",
      "action": "swap",
      "severity": 4,
      "swapTo": "calf-stretch"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "soleus-raise"
  ],
  "regressions": [
    "calf-stretch"
  ],
  "alternatives": [
    "ankle-cars",
    "foot-intrinsic-raise"
  ],
  "prerequisites": [
    "Calf stretch completed"
  ],
  "assessmentProtocol": [
    "Screen: Calf stretch completed",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: calf-stretch if form breaks"
  ]
} as MasterExercise;
