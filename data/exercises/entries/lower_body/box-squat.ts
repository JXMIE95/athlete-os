import type { MasterExercise } from "../../../../types/masterExercise";

export const boxSquat: MasterExercise = {
  "version": 1,
  "id": "box-squat",
  "slug": "box-squat",
  "name": "Box Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Squat",
  "category": "strength",
  "equipment": [
    "box",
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
  "videoUrl": "https://www.youtube.com/watch?v=rrJIyZGlK8c",
  "setup": [
    "Set feet shoulder-width; brace before descending into Box Squat",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Reach hips back to box",
    "Light touch pause",
    "Keep chest proud"
  ],
  "commonMistakes": [
    "Plopping onto box",
    "Knees caving",
    "Leaning too far forward"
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
      "swapTo": "sit-to-stand"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "bodyweight-squat"
  ],
  "regressions": [
    "sit-to-stand"
  ],
  "alternatives": [
    "goblet-squat",
    "hack-squat"
  ],
  "prerequisites": [
    "Sit-to-stand standard"
  ],
  "assessmentProtocol": [
    "Screen: Sit-to-stand standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: sit-to-stand if form breaks"
  ]
} as MasterExercise;
