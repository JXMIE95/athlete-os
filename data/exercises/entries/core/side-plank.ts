import type { MasterExercise } from "../../../../types/masterExercise";

export const sidePlank: MasterExercise = {
  "version": 1,
  "id": "side-plank",
  "slug": "side-plank",
  "name": "Side Plank",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Lateral Flexion",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_lateral_flexion",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "stability",
  "secondaryQualities": [],
  "transferScore": 81,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "core"
  ],
  "secondaryMuscles": [
    "glutes",
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 30,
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
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=K2VljzCC16g",
  "setup": [
    "Stack shoulders and hips for Side Plank",
    "Elbow under shoulder; breathe steadily",
    "Scale time before adding load or lever"
  ],
  "execution": [
    "Hold straight line ear to ankle",
    "Breathe steadily — no breath holding",
    "Stop when hips drop or rotate"
  ],
  "coachingCues": [
    "Elbow under shoulder",
    "Straight line ear to ankle",
    "Glute med engaged"
  ],
  "commonMistakes": [
    "Hips dropping",
    "Shoulder collapsing",
    "Rotating into back"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "knee-side-plank"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "side-plank-hip-lift"
  ],
  "regressions": [
    "knee-side-plank"
  ],
  "alternatives": [
    "knee-side-plank",
    "copenhagen-plank"
  ],
  "prerequisites": [
    "Knee side plank standard"
  ],
  "assessmentProtocol": [
    "Screen: Knee side plank standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: knee-side-plank if form breaks"
  ]
} as MasterExercise;
