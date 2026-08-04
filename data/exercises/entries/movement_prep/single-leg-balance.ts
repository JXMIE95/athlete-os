import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegBalance: MasterExercise = {
  "version": 1,
  "id": "single-leg-balance",
  "slug": "single-leg-balance",
  "name": "Single-Leg Balance",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Robustness",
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
  "primaryQuality": "balance",
  "secondaryQualities": [
    "stability",
    "robustness"
  ],
  "transferScore": 78,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "shoulders"
  ],
  "secondaryMuscles": [
    "core",
    "calves"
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Slow nasal breathing throughout Single-Leg Balance",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Single-Leg Balance",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Soft knee glute engaged",
    "Eyes forward tall posture",
    "30-60 sec holds each side"
  ],
  "commonMistakes": [
    "Locked knee",
    "Hip hiking",
    "Looking down collapsing posture"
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
      "swapTo": "band-pull-apart"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "single-leg-balance"
  ],
  "regressions": [
    "band-pull-apart"
  ],
  "alternatives": [
    "ankle-cars",
    "short-foot-drill"
  ],
  "prerequisites": [
    "Band pull-apart or foot prep"
  ],
  "assessmentProtocol": [
    "Screen: Band pull-apart or foot prep",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: band-pull-apart if form breaks"
  ]
} as MasterExercise;
