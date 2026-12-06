import type { MasterExercise } from "../../../../types/masterExercise";

export const gobletSquat: MasterExercise = {
  "version": 1,
  "id": "goblet-squat",
  "slug": "goblet-squat",
  "name": "Goblet Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Front Squat",
  "category": "strength",
  "equipment": [
    "dumbbell",
    "kettlebell"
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
    "KB or DB at chest — elbows inside knees at bottom",
    "Feet shoulder-width, slight toe-out",
    "2–3 warm-up sets before working load"
  ],
  "execution": [
    "Descend until elbows touch inside knees",
    "Drive floor away; keep torso upright",
    "3–8 reps @ RPE 7–8; 2–3 min rest"
  ],
  "coachingCues": [
    "Elbows inside knees",
    "Vertical torso",
    "Bell close to chest"
  ],
  "commonMistakes": [
    "Elbows dropping",
    "Rounding upper back",
    "Knees valgus"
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
      "swapTo": "bodyweight-squat"
    }
  ],
  "loadModifiers": [
    "Without a dumbbell or kettlebell, use the bodyweight squat regression",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "front-squat"
  ],
  "regressions": [
    "bodyweight-squat"
  ],
  "alternatives": [
    "heel-elevated-goblet-squat",
    "tempo-goblet-squat"
  ],
  "prerequisites": [
    "Bodyweight squat standard"
  ],
  "assessmentProtocol": [
    "Screen: 10 pain-free bodyweight squats",
    "Pass: heels down, knees track, no lumbar flexion at bottom",
    "Regress: box-squat or sit-to-stand"
  ]
} as MasterExercise;
