import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegPress: MasterExercise = {
  "version": 1,
  "id": "single-leg-press",
  "slug": "single-leg-press",
  "name": "Single-Leg Press",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Single Leg",
  "category": "strength",
  "equipment": [
    "machine"
  ],
  "primaryGoal": "strength",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 78,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "ankle dorsiflexion",
    "hip flexion"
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
  "videoUrl": "https://www.youtube.com/watch?v=2C-uNgKwPLE",
  "setup": [
    "Set up for Single-Leg Press with stable base"
  ],
  "execution": [
    "Execute Single-Leg Press with control and full intent"
  ],
  "coachingCues": [
    "Foot centered on platform",
    "Full ROM without pelvis tilt",
    "Press through heel"
  ],
  "commonMistakes": [
    "Pelvis rotating",
    "Locking knee hard",
    "Partial reps only"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "split-squat"
    }
  ],
  "loadModifiers": [
    "No machine: use barbell or dumbbell regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pistol-squat"
  ],
  "regressions": [
    "split-squat"
  ],
  "alternatives": [
    "weighted-step-up",
    "b-stance-squat"
  ],
  "prerequisites": [
    "Bilateral leg press base"
  ]
} as MasterExercise;
