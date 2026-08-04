import type { MasterExercise } from "../../../../types/masterExercise";

export const shortFootDrill: MasterExercise = {
  "version": 1,
  "id": "short-foot-drill",
  "slug": "short-foot-drill",
  "name": "Short Foot Drill",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Foot",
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
  "transferScore": 71,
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
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Short Foot Drill with stable base"
  ],
  "execution": [
    "Execute Short Foot Drill with control and full intent"
  ],
  "coachingCues": [
    "Spread toes lightly",
    "Arch lifts without toe curl",
    "Hold 5-10 sec"
  ],
  "commonMistakes": [
    "Curling toes gripping",
    "Over-cramping arch",
    "No progression to balance"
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
      "swapTo": "foot-intrinsic-raise"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "toe-yoga"
  ],
  "regressions": [
    "foot-intrinsic-raise"
  ],
  "alternatives": [
    "foot-intrinsic-raise",
    "single-leg-balance"
  ],
  "prerequisites": [
    "Foot intrinsic raise standard"
  ]
} as MasterExercise;
