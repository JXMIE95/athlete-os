import type { MasterExercise } from "../../../../types/masterExercise";

export const medBallPushPress: MasterExercise = {
  "version": 1,
  "id": "med-ball-push-press",
  "slug": "med-ball-push-press",
  "name": "Medicine Ball Push Press",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "power",
  "secondaryQualities": [],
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
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Set up for Medicine Ball Push Press with stable base"
  ],
  "execution": [
    "Execute Medicine Ball Push Press with control and full intent"
  ],
  "coachingCues": [
    "Light dip and drive",
    "Ball stays close on way up",
    "Full lockout"
  ],
  "commonMistakes": [
    "Pressing without leg drive",
    "Ball drifting forward",
    "Overarching at top"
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
      "swapTo": "wall-ball"
    }
  ],
  "loadModifiers": [
    "No medicine ball: use bodyweight throw or slam alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "overhead-med-ball-throw"
  ],
  "regressions": [
    "wall-ball"
  ],
  "alternatives": [
    "push-press",
    "med-ball-chest-pass"
  ],
  "prerequisites": [
    "Wall ball or press base"
  ]
} as MasterExercise;
