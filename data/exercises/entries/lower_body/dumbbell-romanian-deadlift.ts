import type { MasterExercise } from "../../../../types/masterExercise";

export const dumbbellRomanianDeadlift: MasterExercise = {
  "version": 1,
  "id": "dumbbell-romanian-deadlift",
  "slug": "dumbbell-romanian-deadlift",
  "name": "Dumbbell Romanian Deadlift",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Romanian Deadlift",
  "category": "strength",
  "equipment": [
    "dumbbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 55,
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Zfr6wizR8rs",
  "setup": [
    "Set up for Dumbbell Romanian Deadlift with stable base"
  ],
  "execution": [
    "Execute Dumbbell Romanian Deadlift with control and full intent"
  ],
  "coachingCues": [
    "DBs trace legs",
    "Neutral spine",
    "Hinge not squat"
  ],
  "commonMistakes": [
    "DBs swinging forward",
    "Rounding",
    "Bending knees excess"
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
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "romanian-deadlift"
  ],
  "regressions": [
    "kettlebell-deadlift"
  ],
  "alternatives": [
    "single-leg-rdl",
    "b-stance-rdl"
  ],
  "prerequisites": [
    "Bilateral RDL pattern"
  ]
} as MasterExercise;
