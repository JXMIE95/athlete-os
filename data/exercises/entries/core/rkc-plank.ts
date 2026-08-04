import type { MasterExercise } from "../../../../types/masterExercise";

export const rkcPlank: MasterExercise = {
  "version": 1,
  "id": "rkc-plank",
  "slug": "rkc-plank",
  "name": "RKC Plank",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Core",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "brace",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "stability",
  "secondaryQualities": [
    "robustness"
  ],
  "transferScore": 75,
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
    "lowerBack": "low",
    "shoulder": "low"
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
  "videoUrl": "https://www.youtube.com/watch?v=6TKktamzq4o",
  "setup": [
    "Set neutral spine before RKC Plank",
    "Breathe into brace — no breath holding through set",
    "Scale time or lever before adding load"
  ],
  "execution": [
    "Maintain neutral spine entire set",
    "Exhale on exertion; inhale at reset",
    "Stop when hips sag or lumbar extends"
  ],
  "coachingCues": [
    "Pull elbows to toes",
    "Posterior pelvic tilt",
    "Max tension 10-20 sec"
  ],
  "commonMistakes": [
    "Relaxing glutes",
    "Holding too long with poor form",
    "Breath holding throughout"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "plank"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "hollow-hold"
  ],
  "regressions": [
    "plank"
  ],
  "alternatives": [
    "plank",
    "anti-rotation-hold"
  ],
  "prerequisites": [
    "Standard plank hold"
  ],
  "assessmentProtocol": [
    "Screen: Standard plank hold",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: plank if form breaks"
  ]
} as MasterExercise;
