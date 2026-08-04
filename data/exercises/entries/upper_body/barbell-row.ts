import type { MasterExercise } from "../../../../types/masterExercise";

export const barbellRow: MasterExercise = {
  "version": 1,
  "id": "barbell-row",
  "slug": "barbell-row",
  "name": "Barbell Row",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Pull",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "pull",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "stability"
  ],
  "transferScore": 87,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "back",
    "biceps"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 55,
  "recoveryCost": 47,
  "difficulty": 3,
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
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=2Synad5Yo-g",
  "setup": [
    "Initiate Barbell Row from shoulder blades, not arms",
    "Neutral spine; avoid shrugging at end range",
    "Control eccentric — no dropping from top"
  ],
  "execution": [
    "Pull elbows to pockets or ribs per variation",
    "Pause briefly at end range",
    "Lower under control"
  ],
  "coachingCues": [
    "Hinge parallel-ish",
    "Bar to lower ribs",
    "Lats engaged"
  ],
  "commonMistakes": [
    "Rounding back",
    "Standing too upright",
    "Jerking weight"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "dumbbell-row"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pendlay-row"
  ],
  "regressions": [
    "dumbbell-row"
  ],
  "alternatives": [
    "chest-supported-row",
    "t-bar-row"
  ],
  "prerequisites": [
    "Hinge and row base"
  ],
  "assessmentProtocol": [
    "Screen: Hinge and row base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: dumbbell-row if form breaks"
  ]
} as MasterExercise;
