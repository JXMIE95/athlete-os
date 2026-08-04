import type { MasterExercise } from "../../../../types/masterExercise";

export const trapBarDeadlift: MasterExercise = {
  "version": 1,
  "id": "trap-bar-deadlift",
  "slug": "trap-bar-deadlift",
  "name": "Trap Bar Deadlift",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Trap Bar",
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
    "knee": "moderate",
    "lowerBack": "moderate"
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
    "Hinge at hips — shins vertical for Trap Bar Deadlift",
    "Lats engaged; bar or load close to body",
    "Stop set when lumbar position cannot be maintained"
  ],
  "execution": [
    "Push hips back; feel hamstrings load",
    "Lock out with glutes — not lumbar extension",
    "Control eccentric on every rep"
  ],
  "coachingCues": [
    "Handles centered",
    "Push floor away",
    "Stand tall"
  ],
  "commonMistakes": [
    "Squatting too upright",
    "Hips rising first",
    "Dropping chest"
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
    "conventional-deadlift"
  ],
  "regressions": [
    "kettlebell-deadlift"
  ],
  "alternatives": [
    "trap-bar-rdl",
    "sumo-deadlift"
  ],
  "prerequisites": [
    "Hinge pattern"
  ],
  "assessmentProtocol": [
    "Screen: Hinge pattern",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: kettlebell-deadlift if form breaks"
  ]
} as MasterExercise;
