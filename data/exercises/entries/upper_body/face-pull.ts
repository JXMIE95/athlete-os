import type { MasterExercise } from "../../../../types/masterExercise";

export const facePull: MasterExercise = {
  "version": 1,
  "id": "face-pull",
  "slug": "face-pull",
  "name": "Face Pull",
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
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "stability"
  ],
  "transferScore": 93,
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
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 30,
  "recoveryCost": 26,
  "difficulty": 1,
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
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Initiate Face Pull from shoulder blades, not arms",
    "Neutral spine; avoid shrugging at end range",
    "Control eccentric — no dropping from top"
  ],
  "execution": [
    "Pull elbows to pockets or ribs per variation",
    "Pause briefly at end range",
    "Lower under control"
  ],
  "coachingCues": [
    "Pull to face external rotate",
    "Ribs down",
    "Squeeze rear delts"
  ],
  "commonMistakes": [
    "Shrugging",
    "Hyperextending lumbar",
    "Too heavy"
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
      "swapTo": "band-pull-apart"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "cable-row"
  ],
  "regressions": [
    "band-pull-apart"
  ],
  "alternatives": [
    "rear-delt-fly",
    "ytw"
  ],
  "prerequisites": [
    "Band pull-apart or row base"
  ],
  "assessmentProtocol": [
    "Screen: Band pull-apart or row base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: band-pull-apart if form breaks"
  ]
} as MasterExercise;
