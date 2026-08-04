import type { MasterExercise } from "../../../../types/masterExercise";

export const bodyweightSquat: MasterExercise = {
  "version": 1,
  "id": "bodyweight-squat",
  "slug": "bodyweight-squat",
  "name": "Bodyweight Squat",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "balance"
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
  "videoUrl": "https://www.youtube.com/watch?v=MeIiIdhvXT4",
  "setup": [
    "Set feet shoulder-width; brace before descending into Bodyweight Squat",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Brace before descent",
    "Knees track toes",
    "Full foot pressure"
  ],
  "commonMistakes": [
    "Heels rising",
    "Butt wink at depth",
    "Rushing reps"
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
      "swapTo": "box-squat"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "goblet-squat"
  ],
  "regressions": [
    "box-squat"
  ],
  "alternatives": [
    "deep-squat-hold",
    "tempo-goblet-squat"
  ],
  "prerequisites": [
    "Box squat control"
  ],
  "assessmentProtocol": [
    "Screen: Box squat control",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: box-squat if form breaks"
  ]
} as MasterExercise;
