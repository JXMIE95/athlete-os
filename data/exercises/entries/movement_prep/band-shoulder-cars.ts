import type { MasterExercise } from "../../../../types/masterExercise";

export const bandShoulderCars: MasterExercise = {
  "version": 1,
  "id": "band-shoulder-cars",
  "slug": "band-shoulder-cars",
  "name": "Band Assisted Shoulder CARs",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Shoulder Mobility",
  "category": "warmup",
  "equipment": [
    "none"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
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
    "shoulders"
  ],
  "secondaryMuscles": [
    "back"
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
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Set up for Band Assisted Shoulder CARs with stable base"
  ],
  "execution": [
    "Execute Band Assisted Shoulder CARs with control and full intent"
  ],
  "coachingCues": [
    "Band supports arm weight",
    "Slow circles",
    "No rib flare"
  ],
  "commonMistakes": [
    "Band too thick",
    "Trunk lean",
    "Painful elevation"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 3,
      "swapTo": "wall-slide"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "shoulder-cars"
  ],
  "regressions": [
    "wall-slide"
  ],
  "alternatives": [
    "band-pull-apart",
    "scap-push-up"
  ],
  "prerequisites": [
    "Light band tension"
  ]
} as MasterExercise;
