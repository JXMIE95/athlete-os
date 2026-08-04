import type { MasterExercise } from "../../../../types/masterExercise";

export const deadBug: MasterExercise = {
  "version": 1,
  "id": "dead-bug",
  "slug": "dead-bug",
  "name": "Dead Bug",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "stability",
  "secondaryQualities": [
    "robustness"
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
  "fatigueCost": 25,
  "recoveryCost": 21,
  "difficulty": 2,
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
  "videoUrl": "https://www.youtube.com/watch?v=oaLJzu2UpRQ",
  "setup": [
    "Set neutral spine before Dead Bug",
    "Breathe into brace — no breath holding through set",
    "Scale time or lever before adding load"
  ],
  "execution": [
    "Maintain neutral spine entire set",
    "Exhale on exertion; inhale at reset",
    "Stop when hips sag or lumbar extends"
  ],
  "coachingCues": [
    "Ribs down before moving",
    "Slow controlled reach",
    "Return without losing position"
  ],
  "commonMistakes": [
    "Lower back peeling up",
    "Holding breath entire set",
    "Bending knees too shallow"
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
      "swapTo": "supine-dead-bug"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "plank"
  ],
  "regressions": [
    "supine-dead-bug"
  ],
  "alternatives": [
    "supine-dead-bug",
    "bird-dog"
  ],
  "prerequisites": [
    "Supine dead bug standard"
  ],
  "assessmentProtocol": [
    "Screen: Supine dead bug standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: supine-dead-bug if form breaks"
  ]
} as MasterExercise;
