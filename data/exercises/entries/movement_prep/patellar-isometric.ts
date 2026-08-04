import type { MasterExercise } from "../../../../types/masterExercise";

export const patellarIsometric: MasterExercise = {
  "version": 1,
  "id": "patellar-isometric",
  "slug": "patellar-isometric",
  "name": "Patellar Isometric",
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
  "movementComplexity": 2,
  "skillLevel": 2,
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
  "videoUrl": "https://www.youtube.com/watch?v=3igyh6eqGvc",
  "setup": [
    "Set feet shoulder-width; brace before descending into Patellar Isometric",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "45° knee angle hold",
    "Heels down quads engaged",
    "Hold 30-45 sec pain-free"
  ],
  "commonMistakes": [
    "Angle too deep early",
    "Holding breath",
    "Pain above 3/10 ignored"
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
      "swapTo": "wall-sit"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "spanish-squat"
  ],
  "regressions": [
    "wall-sit"
  ],
  "alternatives": [
    "sit-to-stand",
    "terminal-knee-extension"
  ],
  "prerequisites": [
    "Wall sit or sit-to-stand base"
  ],
  "assessmentProtocol": [
    "Screen: Wall sit or sit-to-stand base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: wall-sit if form breaks"
  ]
} as MasterExercise;
