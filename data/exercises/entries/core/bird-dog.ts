import type { MasterExercise } from "../../../../types/masterExercise";

export const birdDog: MasterExercise = {
  "version": 1,
  "id": "bird-dog",
  "slug": "bird-dog",
  "name": "Bird Dog",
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
  "videoUrl": "https://www.youtube.com/watch?v=oaLJzu2UpRQ",
  "setup": [
    "Anchor low for Bird Dog — rotate through thoracic spine",
    "Hips stable; force from trunk not arms",
    "Control return — no snapping back"
  ],
  "execution": [
    "Rotate through trunk — hips stable",
    "Control return to start",
    "Stop before compensating through lumbar"
  ],
  "coachingCues": [
    "Reach long opposite limbs",
    "Level hips and shoulders",
    "Pause 2 sec each rep"
  ],
  "commonMistakes": [
    "Rotating open through lumbar",
    "Hips hiking",
    "Rushing without pause"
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
      "swapTo": "quadruped-rotation"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "half-kneeling-chop"
  ],
  "regressions": [
    "quadruped-rotation"
  ],
  "alternatives": [
    "dead-bug",
    "quadruped-rotation"
  ],
  "prerequisites": [
    "Quadruped rotation standard"
  ],
  "assessmentProtocol": [
    "Screen: Quadruped rotation standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: quadruped-rotation if form breaks"
  ]
} as MasterExercise;
