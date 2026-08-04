import type { MasterExercise } from "../../../../types/masterExercise";

export const romanianDeadlift: MasterExercise = {
  "version": 1,
  "id": "romanian-deadlift",
  "slug": "romanian-deadlift",
  "name": "Romanian Deadlift",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Romanian Deadlift",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 94,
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=Zfr6wizR8rs",
  "setup": [
    "Barbell or DBs — soft knees, hips high",
    "Feet hip-width; bar over mid-foot",
    "Brace before each rep — lats to pockets"
  ],
  "execution": [
    "Push hips back until hamstring stretch",
    "Bar skims thighs; neutral spine throughout",
    "3–6 reps @ RPE 7–8; stop before lumbar rounds"
  ],
  "coachingCues": [
    "Push hips back",
    "Bar stays close",
    "Stop at hamstring tension"
  ],
  "commonMistakes": [
    "Squatting down",
    "Bar drifting",
    "Overextending at top"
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
    "single-leg-rdl"
  ],
  "regressions": [
    "kettlebell-deadlift"
  ],
  "alternatives": [
    "dumbbell-romanian-deadlift",
    "stiff-leg-deadlift"
  ],
  "prerequisites": [
    "Hip hinge proficiency"
  ],
  "assessmentProtocol": [
    "Prerequisite: hip-hinge-dowel clean × 10",
    "Pass: hamstring stretch felt, spine unchanged at bottom",
    "Regress: hip-hinge-dowel or glute-bridge"
  ]
} as MasterExercise;
