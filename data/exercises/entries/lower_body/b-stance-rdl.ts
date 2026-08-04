import type { MasterExercise } from "../../../../types/masterExercise";

export const bStanceRdl: MasterExercise = {
  "version": 1,
  "id": "b-stance-rdl",
  "slug": "b-stance-rdl",
  "name": "B-Stance Romanian Deadlift",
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
    "Set up for B-Stance Romanian Deadlift with stable base"
  ],
  "execution": [
    "Execute B-Stance Romanian Deadlift with control and full intent"
  ],
  "coachingCues": [
    "Minor back toe assist",
    "Load on front leg",
    "Same hinge as RDL"
  ],
  "commonMistakes": [
    "Back leg taking load",
    "Hips rotating",
    "Rounding"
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
      "swapTo": "romanian-deadlift"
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
    "romanian-deadlift"
  ],
  "alternatives": [
    "b-stance-squat",
    "landmine-rdl"
  ],
  "prerequisites": [
    "Bilateral RDL"
  ]
} as MasterExercise;
