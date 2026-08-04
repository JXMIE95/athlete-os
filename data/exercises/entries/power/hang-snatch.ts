import type { MasterExercise } from "../../../../types/masterExercise";

export const hangSnatch: MasterExercise = {
  "version": 1,
  "id": "hang-snatch",
  "slug": "hang-snatch",
  "name": "Hang Snatch",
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
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Set up for Hang Snatch with stable base"
  ],
  "execution": [
    "Execute Hang Snatch with control and full intent"
  ],
  "coachingCues": [
    "Wide grip snatch width",
    "Hips back to hang",
    "Punch under aggressively"
  ],
  "commonMistakes": [
    "Pressing out overhead",
    "Bar looping forward",
    "Soft overhead lockout"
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
      "swapTo": "muscle-snatch"
    }
  ],
  "loadModifiers": [
    "No Olympic bar: use kettlebell or medicine ball alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "power-snatch"
  ],
  "regressions": [
    "muscle-snatch"
  ],
  "alternatives": [
    "snatch-pull",
    "hang-power-position"
  ],
  "prerequisites": [
    "Muscle snatch pattern"
  ]
} as MasterExercise;
