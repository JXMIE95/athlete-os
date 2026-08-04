import type { MasterExercise } from "../../../../types/masterExercise";

export const landmineRotation: MasterExercise = {
  "version": 1,
  "id": "landmine-rotation",
  "slug": "landmine-rotation",
  "name": "Landmine Rotation",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Rotation",
  "category": "accessory",
  "equipment": [
    "barbell"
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
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Set up for Landmine Rotation with stable base"
  ],
  "execution": [
    "Execute Landmine Rotation with control and full intent"
  ],
  "coachingCues": [
    "Pivot feet as needed",
    "Power from hips not spine",
    "Bar path stays close"
  ],
  "commonMistakes": [
    "Spine twisting under load",
    "Arms pulling bar",
    "Feet glued when pivot needed"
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
      "swapTo": "half-kneeling-chop"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or band alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "medicine-ball-rotational-throw"
  ],
  "regressions": [
    "half-kneeling-chop"
  ],
  "alternatives": [
    "landmine-anti-rotation",
    "half-kneeling-chop"
  ],
  "prerequisites": [
    "Half-kneeling chop standard"
  ]
} as MasterExercise;
