import type { MasterExercise } from "../../../../types/masterExercise";

export const upperBodyPrep: MasterExercise = {
  "version": 1,
  "id": "upper-body-prep",
  "slug": "upper-body-prep",
  "name": "Upper Body Prep",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Mobility",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
    "develop_upper_force",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "mobility",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 52,
  "programming": {
    "repRange": "5-12",
    "setRange": "2-4",
    "tempo": "slow owned ROM",
    "rpe": "4-6",
    "rest": "30-60 sec",
    "frequency": "daily or pre-session"
  },
  "primaryMuscles": [
    "shoulders",
    "back"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "shoulder": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 8,
  "recoveryCost": 3,
  "difficulty": 1,
  "blueprints": [
    "athletic-foundation",
    "longevity",
    "return-to-sport",
    "running",
    "hybrid",
    "strength",
    "performance"
  ],
  "sports": [
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "develop_upper_force",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Upper Body Prep with stable base"
  ],
  "execution": [
    "Execute Upper Body Prep with control and full intent"
  ],
  "coachingCues": [
    "Wall slides and shoulder CARs",
    "Open the thoracic spine",
    "No forcing range"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "shoulder-cars",
    "t-spine-rotation"
  ],
  "regressions": [
    "band-pull-apart",
    "wall-slide"
  ],
  "alternatives": [
    "wall-slide",
    "shoulder-cars"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
