import type { MasterExercise } from "../../../../types/masterExercise";

export const hangPowerClean: MasterExercise = {
  "version": 1,
  "id": "hang-power-clean",
  "slug": "hang-power-clean",
  "name": "Hang Power Clean",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Olympic Lifting",
  "category": "power",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "power",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "power",
  "secondaryQualities": [
    "robustness"
  ],
  "transferScore": 78,
  "programming": {
    "repRange": "1-5",
    "setRange": "3-6",
    "tempo": "explosive intent",
    "rpe": "6-8",
    "rest": "2-4 min",
    "frequency": "2-3×/week when fresh"
  },
  "primaryMuscles": [
    "glutes",
    "hamstrings",
    "quads"
  ],
  "secondaryMuscles": [
    "shoulders",
    "core",
    "back"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "shoulder": "moderate",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 50,
  "recoveryCost": 43,
  "difficulty": 3,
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
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=uUeV3LwisDI",
  "setup": [
    "Set up for Hang Power Clean with stable base"
  ],
  "execution": [
    "Execute Hang Power Clean with control and full intent"
  ],
  "coachingCues": [
    "Hang at knee or mid-thigh",
    "Minimal dip before pull",
    "Power receive only"
  ],
  "commonMistakes": [
    "Squatting every rep",
    "Slow elbows",
    "Bar looping"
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
      "swapTo": "hang-clean"
    }
  ],
  "loadModifiers": [
    "No Olympic bar: use kettlebell or medicine ball alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "power-clean"
  ],
  "regressions": [
    "hang-clean"
  ],
  "alternatives": [
    "block-clean",
    "kb-goblet-clean"
  ],
  "prerequisites": [
    "Hang clean standard"
  ]
} as MasterExercise;
