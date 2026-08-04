import type { MasterExercise } from "../../../../types/masterExercise";

export const ankleMobilityWall: MasterExercise = {
  "version": 1,
  "id": "ankle-mobility-wall",
  "slug": "ankle-mobility-wall",
  "name": "Ankle Mobility Wall Drill",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Ankle",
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
  "transferScore": 77,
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
    "Slow nasal breathing throughout Ankle Mobility Wall Drill",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Ankle Mobility Wall Drill",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Heel down priority",
    "Pulse into dorsiflexion",
    "Measure progress over weeks"
  ],
  "commonMistakes": [
    "Heel lifting early",
    "Knee collapsing inward",
    "Bouncing aggressively"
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
      "swapTo": "ankle-cars"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "end-range-ankle-lift"
  ],
  "regressions": [
    "ankle-cars"
  ],
  "alternatives": [
    "calf-stretch",
    "deep-squat-hold"
  ],
  "prerequisites": [
    "Ankle CARs standard"
  ],
  "assessmentProtocol": [
    "Screen: Ankle CARs standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: ankle-cars if form breaks"
  ]
} as MasterExercise;
