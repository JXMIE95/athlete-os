import type { MasterExercise } from "../../../../types/masterExercise";

export const landmineAntiRotation: MasterExercise = {
  "version": 1,
  "id": "landmine-anti-rotation",
  "slug": "landmine-anti-rotation",
  "name": "Landmine Anti-Rotation",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Rotation",
  "category": "accessory",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_rotate",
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
    "Set up for Landmine Anti-Rotation with stable base"
  ],
  "execution": [
    "Execute Landmine Anti-Rotation with control and full intent"
  ],
  "coachingCues": [
    "Press bar to extension",
    "Resist bar pulling you open",
    "Hips and ribs square"
  ],
  "commonMistakes": [
    "Rotating with the bar",
    "Overarching to resist",
    "Stance too narrow"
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
      "swapTo": "pallof-walkout"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or band alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "landmine-rotation"
  ],
  "regressions": [
    "pallof-walkout"
  ],
  "alternatives": [
    "pallof-press",
    "half-kneeling-chop"
  ],
  "prerequisites": [
    "Pallof walkout standard"
  ]
} as MasterExercise;
