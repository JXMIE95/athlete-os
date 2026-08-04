import type { MasterExercise } from "../../../../types/masterExercise";

export const calfStretch: MasterExercise = {
  "version": 1,
  "id": "calf-stretch",
  "slug": "calf-stretch",
  "name": "Standing Calf Stretch",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 91,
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
  "fatigueCost": 15,
  "recoveryCost": 13,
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
    "Slow nasal breathing throughout Standing Calf Stretch",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Standing Calf Stretch",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Heel heavy hips square",
    "Hold 30-45 sec",
    "Breathe into stretch"
  ],
  "commonMistakes": [
    "Heel lifting",
    "Foot pronating",
    "Bouncing stretch"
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
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "tibialis-raise"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "ankle-mobility-wall",
    "soleus-raise"
  ],
  "prerequisites": [
    "Wall or step available"
  ],
  "assessmentProtocol": [
    "Screen: Wall or step available",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: movement-prep if form breaks"
  ]
} as MasterExercise;
