import type { MasterExercise } from "../../../../types/masterExercise";

export const conventionalDeadlift: MasterExercise = {
  "version": 1,
  "id": "conventional-deadlift",
  "slug": "conventional-deadlift",
  "name": "Conventional Deadlift",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Deadlift",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 90,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "hamstrings",
    "glutes"
  ],
  "secondaryMuscles": [
    "back",
    "core"
  ],
  "jointStress": {
    "lowerBack": "high",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 75,
  "recoveryCost": 64,
  "difficulty": 4,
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=op9kVnSso6Q",
  "setup": [
    "Hinge at hips — shins vertical for Conventional Deadlift",
    "Lats engaged; bar or load close to body",
    "Stop set when lumbar position cannot be maintained"
  ],
  "execution": [
    "Push hips back; feel hamstrings load",
    "Lock out with glutes — not lumbar extension",
    "Control eccentric on every rep"
  ],
  "coachingCues": [
    "Bar over mid-foot",
    "Wedge before pull",
    "Bar stays close"
  ],
  "commonMistakes": [
    "Hips shooting up",
    "Bar away from legs",
    "Soft lockout"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "kettlebell-deadlift"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "deficit-deadlift"
  ],
  "regressions": [
    "kettlebell-deadlift"
  ],
  "alternatives": [
    "sumo-deadlift",
    "rack-pull"
  ],
  "prerequisites": [
    "KB or trap bar base"
  ],
  "assessmentProtocol": [
    "Screen: KB or trap bar base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: kettlebell-deadlift if form breaks"
  ]
} as MasterExercise;
