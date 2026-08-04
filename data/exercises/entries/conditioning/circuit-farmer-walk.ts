import type { MasterExercise } from "../../../../types/masterExercise";

export const circuitFarmerWalk: MasterExercise = {
  "version": 1,
  "id": "circuit-farmer-walk",
  "slug": "circuit-farmer-walk",
  "name": "Circuit Farmer Walk",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Conditioning",
  "category": "conditioning",
  "equipment": [
    "dumbbell"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_capacity",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 82,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
  },
  "primaryMuscles": [
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "core",
    "hamstrings"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 45,
  "recoveryCost": 34,
  "difficulty": 3,
  "blueprints": [
    "hybrid",
    "fat-loss",
    "running",
    "hyrox",
    "performance",
    "longevity"
  ],
  "sports": [
    "general",
    "running",
    "field",
    "team",
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Set up for Circuit Farmer Walk with stable base"
  ],
  "execution": [
    "Execute Circuit Farmer Walk with control and full intent"
  ],
  "coachingCues": [
    "Farmer carry between stations",
    "Grip and posture priority",
    "Rest as programmed"
  ],
  "commonMistakes": [
    "Shrugging under fatigue",
    "Dropping loads unsafely",
    "Running with farmer handles"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "mixed-modal-conditioning"
    }
  ],
  "loadModifiers": [
    "No dumbbells: use bodyweight carry regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "hyrox-simulation"
  ],
  "regressions": [
    "mixed-modal-conditioning"
  ],
  "alternatives": [
    "farmer-carry",
    "mixed-modal-conditioning"
  ],
  "prerequisites": [
    "Mixed-modal conditioning base"
  ]
} as MasterExercise;
