import type { MasterExercise } from "../../../../types/masterExercise";

export const stepDown: MasterExercise = {
  "version": 1,
  "id": "step-down",
  "slug": "step-down",
  "name": "Step Down",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "VMO",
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
    "ankle": "low"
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
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Set feet shoulder-width; brace before descending into Step Down",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Slow 3 sec lowering",
    "Knee tracks over toe",
    "Tap heel lightly"
  ],
  "commonMistakes": [
    "Knee valgus on descent",
    "Dropping fast",
    "Step too high early"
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
      "swapTo": "terminal-knee-extension"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "vmo-wall-sit"
  ],
  "regressions": [
    "terminal-knee-extension"
  ],
  "alternatives": [
    "sit-to-stand",
    "poliquin-step"
  ],
  "prerequisites": [
    "Terminal knee extension standard"
  ],
  "assessmentProtocol": [
    "Screen: Terminal knee extension standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: terminal-knee-extension if form breaks"
  ]
} as MasterExercise;
