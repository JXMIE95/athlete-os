import type { MasterExercise } from "../../../../types/masterExercise";

export const sitToStand: MasterExercise = {
  "version": 1,
  "id": "sit-to-stand",
  "slug": "sit-to-stand",
  "name": "Sit to Stand",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Squat",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 76,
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
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [
    "ankle dorsiflexion",
    "hip flexion"
  ],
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
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=MeIiIdhvXT4",
  "setup": [
    "Set feet shoulder-width; brace before descending into Sit to Stand",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Feet shoulder width",
    "Nose over toes on descent",
    "Drive through whole foot"
  ],
  "commonMistakes": [
    "Collapsing inward knees",
    "Using arms to yank up",
    "Dropping plop onto chair"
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
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "box-squat"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "bodyweight-squat",
    "goblet-squat"
  ],
  "prerequisites": [
    "Pain-free knee flexion"
  ],
  "assessmentProtocol": [
    "Screen: Pain-free knee flexion",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: movement-prep if form breaks"
  ]
} as MasterExercise;
