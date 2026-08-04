import type { MasterExercise } from "../../../../types/masterExercise";

export const medicineBallSlam: MasterExercise = {
  "version": 1,
  "id": "medicine-ball-slam",
  "slug": "medicine-ball-slam",
  "name": "Medicine Ball Slam",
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=cnyTQDSE884",
  "setup": [
    "Clear throw zone for Medicine Ball Slam",
    "Load hip before release",
    "Stop when power drops"
  ],
  "execution": [
    "Explode from hip — follow through",
    "Reset position between reps",
    "Stop when velocity drops"
  ],
  "coachingCues": [
    "Reach overhead",
    "Slam through floor intent",
    "Reset between reps"
  ],
  "commonMistakes": [
    "Using spine not hips",
    "Slamming on toes",
    "Chasing speed over form"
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
      "swapTo": "med-ball-chest-pass"
    }
  ],
  "loadModifiers": [
    "No medicine ball: use bodyweight throw or slam alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "wall-ball"
  ],
  "regressions": [
    "med-ball-chest-pass"
  ],
  "alternatives": [
    "rotational-slam",
    "med-ball-scoop-toss"
  ],
  "prerequisites": [
    "Med ball chest pass"
  ],
  "assessmentProtocol": [
    "Screen: Med ball chest pass",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: med-ball-chest-pass if form breaks"
  ]
} as MasterExercise;
