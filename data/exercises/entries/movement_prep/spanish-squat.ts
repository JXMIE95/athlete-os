import type { MasterExercise } from "../../../../types/masterExercise";

export const spanishSquat: MasterExercise = {
  "version": 1,
  "id": "spanish-squat",
  "slug": "spanish-squat",
  "name": "Spanish Squat",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Tendon",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "squat",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 80,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "quads"
  ],
  "secondaryMuscles": [
    "glutes",
    "core"
  ],
  "jointStress": {
    "ankle": "moderate",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "ankle dorsiflexion",
    "hip flexion"
  ],
  "fatigueCost": 18,
  "recoveryCost": 15,
  "difficulty": 3,
  "blueprints": [
    "athletic-foundation",
    "longevity",
    "return-to-sport",
    "running",
    "hybrid",
    "strength",
    "performance"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=3igyh6eqGvc",
  "setup": [
    "Set feet shoulder-width; brace before descending into Spanish Squat",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Band behind knees",
    "Sit back shins vertical",
    "Hold or slow reps"
  ],
  "commonMistakes": [
    "Band too low on calves",
    "Rising onto toes",
    "Too much knee flexion early"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "patellar-isometric"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "copenhagen-adduction"
  ],
  "regressions": [
    "patellar-isometric"
  ],
  "alternatives": [
    "wall-sit",
    "patellar-isometric"
  ],
  "prerequisites": [
    "Patellar isometric standard"
  ],
  "assessmentProtocol": [
    "Screen: Patellar isometric standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: patellar-isometric if form breaks"
  ]
} as MasterExercise;
