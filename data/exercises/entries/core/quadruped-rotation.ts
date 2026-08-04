import type { MasterExercise } from "../../../../types/masterExercise";

export const quadrupedRotation: MasterExercise = {
  "version": 1,
  "id": "quadruped-rotation",
  "slug": "quadruped-rotation",
  "name": "Quadruped Rotation",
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
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Quadruped Rotation with stable base"
  ],
  "execution": [
    "Execute Quadruped Rotation with control and full intent"
  ],
  "coachingCues": [
    "Hand behind head",
    "Rotate through thoracic spine",
    "Hips quiet and level"
  ],
  "commonMistakes": [
    "Hips shifting with rotation",
    "Lumbar doing the work",
    "Fast uncontrolled reps"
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
      "swapTo": "cat-cow"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "bird-dog"
  ],
  "regressions": [
    "cat-cow"
  ],
  "alternatives": [
    "cat-cow",
    "half-kneeling-chop"
  ],
  "prerequisites": [
    "Cat-cow proficiency"
  ]
} as MasterExercise;
