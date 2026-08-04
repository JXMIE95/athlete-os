import type { MasterExercise } from "../../../../types/masterExercise";

export const deepSquatHold: MasterExercise = {
  "version": 1,
  "id": "deep-squat-hold",
  "slug": "deep-squat-hold",
  "name": "Deep Squat Hold",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "ATG",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 91,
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
    "knee": "moderate",
    "ankle": "moderate"
  },
  "mobilityRequirements": [
    "ankle dorsiflexion",
    "hip flexion"
  ],
  "fatigueCost": 15,
  "recoveryCost": 13,
  "difficulty": 2,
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set feet shoulder-width; brace before descending into Deep Squat Hold",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Heels down when possible",
    "Knees track over toes",
    "Breathe in bottom position"
  ],
  "commonMistakes": [
    "Heels lifting off floor",
    "Knees caving inward",
    "Rounding upper back"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "hip"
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
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "atg-split-squat"
  ],
  "regressions": [
    "goblet-squat"
  ],
  "alternatives": [
    "calf-stretch",
    "ankle-mobility-wall"
  ],
  "prerequisites": [
    "Goblet squat and ankle mobility"
  ],
  "assessmentProtocol": [
    "Screen: Goblet squat and ankle mobility",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: goblet-squat if form breaks"
  ]
} as MasterExercise;
