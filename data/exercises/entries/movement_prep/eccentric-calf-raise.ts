import type { MasterExercise } from "../../../../types/masterExercise";

export const eccentricCalfRaise: MasterExercise = {
  "version": 1,
  "id": "eccentric-calf-raise",
  "slug": "eccentric-calf-raise",
  "name": "Eccentric Calf Raise",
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
    "Slow nasal breathing throughout Eccentric Calf Raise",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Eccentric Calf Raise",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Rise two legs lower one",
    "5 sec lowering phase",
    "Stop before sharp pain"
  ],
  "commonMistakes": [
    "Dropping fast",
    "Too much range early",
    "Skipping isometric prep"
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
      "swapTo": "soleus-isometric"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "calf-raise-hold"
  ],
  "regressions": [
    "soleus-isometric"
  ],
  "alternatives": [
    "standing-calf-raise",
    "soleus-isometric"
  ],
  "prerequisites": [
    "Soleus isometric standard"
  ],
  "assessmentProtocol": [
    "Screen: Soleus isometric standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: soleus-isometric if form breaks"
  ]
} as MasterExercise;
