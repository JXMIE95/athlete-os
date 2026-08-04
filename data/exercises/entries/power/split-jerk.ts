import type { MasterExercise } from "../../../../types/masterExercise";

export const splitJerk: MasterExercise = {
  "version": 1,
  "id": "split-jerk",
  "slug": "split-jerk",
  "name": "Split Jerk",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "power",
  "secondaryQualities": [
    "robustness"
  ],
  "transferScore": 83,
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
  "fatigueCost": 75,
  "recoveryCost": 64,
  "difficulty": 5,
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
  "videoUrl": "https://www.youtube.com/watch?v=rrJIyZGlK8c",
  "setup": [
    "Set up for Split Jerk with stable base"
  ],
  "execution": [
    "Execute Split Jerk with control and full intent"
  ],
  "coachingCues": [
    "Drive then split fast",
    "Front shin vertical",
    "Recover feet together"
  ],
  "commonMistakes": [
    "Short split",
    "Back knee on ground",
    "Pressing out overhead"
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
      "swapTo": "power-jerk"
    }
  ],
  "loadModifiers": [
    "No Olympic bar: use kettlebell or medicine ball alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "squat-clean"
  ],
  "regressions": [
    "power-jerk"
  ],
  "alternatives": [
    "push-jerk",
    "front-squat"
  ],
  "prerequisites": [
    "Power jerk standard"
  ]
} as MasterExercise;
