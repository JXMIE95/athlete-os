import type { MasterExercise } from "../../../../types/masterExercise";

export const terminalKneeExtension: MasterExercise = {
  "version": 1,
  "id": "terminal-knee-extension",
  "slug": "terminal-knee-extension",
  "name": "Terminal Knee Extension",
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
  "videoUrl": "https://www.youtube.com/watch?v=W7n9dUiEbLM",
  "setup": [
    "Set feet shoulder-width; brace before descending into Terminal Knee Extension",
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell"
  ],
  "execution": [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Band behind knee",
    "Extend last 20° only",
    "Squeeze quad at top"
  ],
  "commonMistakes": [
    "Hyperextending knee",
    "Band too heavy",
    "Shifting hips sideways"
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
    "step-down"
  ],
  "regressions": [
    "wall-sit"
  ],
  "alternatives": [
    "patellar-isometric",
    "spanish-squat"
  ],
  "prerequisites": [
    "Wall sit or patellar isometric base"
  ],
  "assessmentProtocol": [
    "Screen: Wall sit or patellar isometric base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: wall-sit if form breaks"
  ]
} as MasterExercise;
