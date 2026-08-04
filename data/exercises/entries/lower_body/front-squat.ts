import type { MasterExercise } from "../../../../types/masterExercise";

export const frontSquat: MasterExercise = {
  "version": 1,
  "id": "front-squat",
  "slug": "front-squat",
  "name": "Front Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Front Squat",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "balance"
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
  "videoUrl": "https://www.youtube.com/watch?v=rrJIyZGlK8c",
  "setup": [
    "Set feet shoulder-width; brace before descending into Front Squat",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Elbows high rack position",
    "Full foot grip",
    "Drive up with legs"
  ],
  "commonMistakes": [
    "Bar rolling off shoulders",
    "Torso pitching forward",
    "Wrist pain from poor rack"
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
      "swapTo": "goblet-squat"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "cross-arm-front-squat"
  ],
  "regressions": [
    "goblet-squat"
  ],
  "alternatives": [
    "zercher-squat",
    "high-bar-squat"
  ],
  "prerequisites": [
    "Goblet squat and rack comfort"
  ],
  "assessmentProtocol": [
    "Screen: Goblet squat and rack comfort",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: goblet-squat if form breaks"
  ]
} as MasterExercise;
