import type { MasterExercise } from "../../../../types/masterExercise";

export const pullUp: MasterExercise = {
  "version": 1,
  "id": "pull-up",
  "slug": "pull-up",
  "name": "Pull-Up",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Pull",
  "category": "strength",
  "equipment": [
    "bodyweight"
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
  "transferScore": 88,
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
    "general",
    "field",
    "court",
    "combat",
    "team"
  ],
  "missionCompatibility": [
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=eGo4IYlbE5g",
  "setup": [
    "Initiate Pull-Up from shoulder blades, not arms",
    "Neutral spine; avoid shrugging at end range",
    "Control eccentric — no dropping from top"
  ],
  "execution": [
    "Pull elbows to pockets or ribs per variation",
    "Pause briefly at end range",
    "Lower under control"
  ],
  "coachingCues": [
    "Start from dead hang",
    "Chest up to bar",
    "Control descent"
  ],
  "commonMistakes": [
    "Kipping",
    "Half reps",
    "Shoulders forward at bottom"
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
      "swapTo": "band-assisted-pull-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "weighted-pull-up"
  ],
  "regressions": [
    "band-assisted-pull-up"
  ],
  "alternatives": [
    "chin-up",
    "neutral-grip-pull-up"
  ],
  "prerequisites": [
    "Inverted row strength"
  ],
  "assessmentProtocol": [
    "Screen: Inverted row strength",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: band-assisted-pull-up if form breaks"
  ]
} as MasterExercise;
