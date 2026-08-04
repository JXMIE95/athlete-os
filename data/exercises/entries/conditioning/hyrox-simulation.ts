import type { MasterExercise } from "../../../../types/masterExercise";

export const hyroxSimulation: MasterExercise = {
  "version": 1,
  "id": "hyrox-simulation",
  "slug": "hyrox-simulation",
  "name": "Hyrox Simulation",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Conditioning",
  "category": "conditioning",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_capacity",
    "restore_recovery"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 87,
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
  "fatigueCost": 70,
  "recoveryCost": 53,
  "difficulty": 5,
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
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Set up for Hyrox Simulation with stable base"
  ],
  "execution": [
    "Execute Hyrox Simulation with control and full intent"
  ],
  "coachingCues": [
    "Run-ski-sled-carry sequence",
    "Pace transitions deliberately",
    "Practice race-order stations"
  ],
  "commonMistakes": [
    "Sprinting every run segment",
    "Skipping sled or carry",
    "No transition practice"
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
      "swapTo": "circuit-farmer-walk"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "ruck-march"
  ],
  "regressions": [
    "circuit-farmer-walk"
  ],
  "alternatives": [
    "mixed-modal-conditioning",
    "sled-march"
  ],
  "prerequisites": [
    "Circuit farmer walk standard"
  ]
} as MasterExercise;
