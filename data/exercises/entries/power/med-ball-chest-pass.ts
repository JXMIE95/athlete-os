import type { MasterExercise } from "../../../../types/masterExercise";

export const medBallChestPass: MasterExercise = {
  "version": 1,
  "id": "med-ball-chest-pass",
  "slug": "med-ball-chest-pass",
  "name": "Medicine Ball Chest Pass",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Medicine Ball",
  "category": "power",
  "equipment": [
    "medicine_ball"
  ],
  "primaryGoal": "power",
  "movementPattern": "throw",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "power",
  "secondaryQualities": [],
  "transferScore": 86,
  "programming": {
    "repRange": "1-5",
    "setRange": "3-6",
    "tempo": "explosive intent",
    "rpe": "6-8",
    "rest": "2-4 min",
    "frequency": "2-3×/week when fresh"
  },
  "primaryMuscles": [
    "core",
    "shoulders"
  ],
  "secondaryMuscles": [
    "glutes",
    "hip_flexors"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 40,
  "recoveryCost": 34,
  "difficulty": 2,
  "blueprints": [
    "performance",
    "hybrid",
    "running",
    "athletic-foundation",
    "strength"
  ],
  "sports": [
    "general",
    "field",
    "court",
    "olympic"
  ],
  "missionCompatibility": [
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=cnyTQDSE884",
  "setup": [
    "Clear throw zone for Medicine Ball Chest Pass",
    "Load hip before release",
    "Stop when power drops"
  ],
  "execution": [
    "Explode from hip — follow through",
    "Reset position between reps",
    "Stop when velocity drops"
  ],
  "coachingCues": [
    "Athletic stance",
    "Explode from hips",
    "Follow through to target"
  ],
  "commonMistakes": [
    "Arms-only throw",
    "Feet leaving ground early",
    "Rounded upper back"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No medicine ball: use bodyweight throw or slam alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "medicine-ball-slam"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "granny-throw",
    "scoop-throw"
  ],
  "prerequisites": [
    "Pain-free chest pass"
  ],
  "assessmentProtocol": [
    "Screen: Pain-free chest pass",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: movement-prep if form breaks"
  ]
} as MasterExercise;
