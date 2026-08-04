import type { MasterExercise } from "../../../../types/masterExercise";

export const halfKneelingChop: MasterExercise = {
  "version": 1,
  "id": "half-kneeling-chop",
  "slug": "half-kneeling-chop",
  "name": "Half-Kneeling Chop",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Rotation",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "rotate",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "stability",
  "secondaryQualities": [
    "coordination",
    "mobility"
  ],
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
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Anchor low for Half-Kneeling Chop — rotate through thoracic spine",
    "Hips stable; force from trunk not arms",
    "Control return — no snapping back"
  ],
  "execution": [
    "Rotate through trunk — hips stable",
    "Control return to start",
    "Stop before compensating through lumbar"
  ],
  "coachingCues": [
    "Front shin vertical",
    "Rotate from hips and thoracic",
    "Control return eccentric"
  ],
  "commonMistakes": [
    "Arching through lumbar",
    "Arms-only chop",
    "Knees caving on front leg"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "bird-dog"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "landmine-rotation"
  ],
  "regressions": [
    "bird-dog"
  ],
  "alternatives": [
    "pallof-press",
    "band-pallof-press"
  ],
  "prerequisites": [
    "Bird dog and anti-rotation base"
  ],
  "assessmentProtocol": [
    "Screen: Bird dog and anti-rotation base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: bird-dog if form breaks"
  ]
} as MasterExercise;
