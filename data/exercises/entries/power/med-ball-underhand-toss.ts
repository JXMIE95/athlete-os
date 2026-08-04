import type { MasterExercise } from "../../../../types/masterExercise";

export const medBallUnderhandToss: MasterExercise = {
  "version": 1,
  "id": "med-ball-underhand-toss",
  "slug": "med-ball-underhand-toss",
  "name": "Med Ball Underhand Toss",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Throw",
  "category": "power",
  "equipment": [
    "medicine_ball"
  ],
  "primaryGoal": "power",
  "movementPattern": "throw",
  "movementIntent": [
    "develop_power",
    "develop_lower_force"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "power",
  "secondaryQualities": [],
  "transferScore": 55,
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
    "quads"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 38,
  "recoveryCost": 28,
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
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=FnCmf-bXCGM",
  "setup": [
    "Set up for Med Ball Underhand Toss with stable base"
  ],
  "execution": [
    "Execute Med Ball Underhand Toss with control and full intent"
  ],
  "coachingCues": [
    "Own throw position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "med-ball-scoop-toss"
  ],
  "regressions": [
    "kb-swing"
  ],
  "alternatives": [
    "wall-ball"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
