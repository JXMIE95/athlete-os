import type { MasterExercise } from "../../../../types/masterExercise";

export const trapBarRdl: MasterExercise = {
  "version": 1,
  "id": "trap-bar-rdl",
  "slug": "trap-bar-rdl",
  "name": "Trap Bar Romanian Deadlift",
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
    "knee": "moderate",
    "lowerBack": "moderate"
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
  "videoUrl": "https://www.youtube.com/watch?v=op9kVnSso6Q",
  "setup": [
    "Set up for Trap Bar Romanian Deadlift with stable base"
  ],
  "execution": [
    "Execute Trap Bar Romanian Deadlift with control and full intent"
  ],
  "coachingCues": [
    "Hinge with neutral spine",
    "Handles slide down shins",
    "Feel hamstring stretch"
  ],
  "commonMistakes": [
    "Rounding back",
    "Knees bending too much",
    "Short ROM"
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
      "swapTo": "trap-bar-deadlift"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "romanian-deadlift"
  ],
  "regressions": [
    "trap-bar-deadlift"
  ],
  "alternatives": [
    "dumbbell-romanian-deadlift",
    "landmine-rdl"
  ],
  "prerequisites": [
    "Trap bar deadlift base"
  ]
} as MasterExercise;
