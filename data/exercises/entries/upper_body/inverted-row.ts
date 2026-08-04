import type { MasterExercise } from "../../../../types/masterExercise";

export const invertedRow: MasterExercise = {
  "version": 1,
  "id": "inverted-row",
  "slug": "inverted-row",
  "name": "Inverted Row",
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
    "Initiate Inverted Row from shoulder blades, not arms",
    "Neutral spine; avoid shrugging at end range",
    "Control eccentric — no dropping from top"
  ],
  "execution": [
    "Pull elbows to pockets or ribs per variation",
    "Pause briefly at end range",
    "Lower under control"
  ],
  "coachingCues": [
    "Body line plank",
    "Chest to bar",
    "Squeeze at top"
  ],
  "commonMistakes": [
    "Hips sagging",
    "Half reps",
    "Shrugging at top"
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
      "swapTo": "scap-push-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pull-up"
  ],
  "regressions": [
    "scap-push-up"
  ],
  "alternatives": [
    "ring-row",
    "chest-supported-row"
  ],
  "prerequisites": [
    "Scap pull or push base"
  ],
  "assessmentProtocol": [
    "Screen: Scap pull or push base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: scap-push-up if form breaks"
  ]
} as MasterExercise;
