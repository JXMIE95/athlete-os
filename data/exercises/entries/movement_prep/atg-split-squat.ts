import type { MasterExercise } from "../../../../types/masterExercise";

export const atgSplitSquat: MasterExercise = {
  "version": 1,
  "id": "atg-split-squat",
  "slug": "atg-split-squat",
  "name": "ATG Split Squat",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 78,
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set feet shoulder-width; brace before descending into ATG Split Squat",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Front shin vertical",
    "Back knee travels down",
    "Torso tall ribs down"
  ],
  "commonMistakes": [
    "Front knee over toe pain",
    "Leaning forward excessively",
    "Short range above parallel"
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
      "swapTo": "deep-squat-hold"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "loaded-atg-split-squat"
  ],
  "regressions": [
    "deep-squat-hold"
  ],
  "alternatives": [
    "deep-squat-hold",
    "poliquin-step"
  ],
  "prerequisites": [
    "Deep squat hold standard"
  ],
  "assessmentProtocol": [
    "Screen: Deep squat hold standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: deep-squat-hold if form breaks"
  ]
} as MasterExercise;
