import type { MasterExercise } from "../../../../types/masterExercise";

export const catCow: MasterExercise = {
  "version": 1,
  "id": "cat-cow",
  "slug": "cat-cow",
  "name": "Cat-Cow",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "stability",
  "secondaryQualities": [
    "coordination",
    "mobility"
  ],
  "transferScore": 91,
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Anchor low for Cat-Cow — rotate through thoracic spine",
    "Hips stable; force from trunk not arms",
    "Control return — no snapping back"
  ],
  "execution": [
    "Rotate through trunk — hips stable",
    "Control return to start",
    "Stop before compensating through lumbar"
  ],
  "coachingCues": [
    "Initiate from pelvis",
    "Slow segmental motion",
    "Full easy breaths each cycle"
  ],
  "commonMistakes": [
    "Only moving neck",
    "Collapsing mid-back",
    "Rushing reps"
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
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "quadruped-rotation"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "bird-dog",
    "t-spine-rotation"
  ],
  "prerequisites": [
    "Quadruped tolerance"
  ],
  "assessmentProtocol": [
    "Screen: Quadruped tolerance",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: movement-prep if form breaks"
  ]
} as MasterExercise;
