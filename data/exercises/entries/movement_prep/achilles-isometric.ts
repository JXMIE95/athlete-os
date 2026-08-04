import type { MasterExercise } from "../../../../types/masterExercise";

export const achillesIsometric: MasterExercise = {
  "version": 1,
  "id": "achilles-isometric",
  "slug": "achilles-isometric",
  "name": "Achilles Isometric",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Achilles",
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
    "ankle": "moderate",
    "knee": "low"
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
    "Slow nasal breathing throughout Achilles Isometric",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Achilles Isometric",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Mid-range hold 30-45 sec",
    "Pain-free load",
    "Even pressure through foot"
  ],
  "commonMistakes": [
    "Holding at painful angle",
    "Too much load day one",
    "Ignoring morning stiffness spike"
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
    "soleus-isometric"
  ],
  "regressions": [
    "calf-stretch"
  ],
  "alternatives": [
    "standing-calf-raise",
    "patellar-isometric"
  ],
  "prerequisites": [
    "Calf stretch and raise base"
  ],
  "assessmentProtocol": [
    "Screen: Calf stretch and raise base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: calf-stretch if form breaks"
  ]
} as MasterExercise;
