import type { MasterExercise } from "../../../../types/masterExercise";

export const tuckHold: MasterExercise = {
  "version": 1,
  "id": "tuck-hold",
  "slug": "tuck-hold",
  "name": "Tuck Hold",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Extension",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_extension",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "stability",
  "secondaryQualities": [],
  "transferScore": 80,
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
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=oaLJzu2UpRQ",
  "setup": [
    "Set up for Tuck Hold with stable base"
  ],
  "execution": [
    "Execute Tuck Hold with control and full intent"
  ],
  "coachingCues": [
    "Low back flat",
    "Knees tucked toward chest",
    "Ribs down chin tucked"
  ],
  "commonMistakes": [
    "Arching off floor",
    "Pulling neck forward",
    "Holding breath entire set"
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
      "swapTo": "dead-bug"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "incline-plank"
  ],
  "regressions": [
    "dead-bug"
  ],
  "alternatives": [
    "hollow-hold",
    "plank"
  ],
  "prerequisites": [
    "Dead bug anti-extension base"
  ]
} as MasterExercise;
