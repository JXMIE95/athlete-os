import type { MasterExercise } from "../../../../types/masterExercise";

export const stepUp: MasterExercise = {
  "version": 1,
  "id": "step-up",
  "slug": "step-up",
  "name": "Step-Up",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Step Up",
  "category": "strength",
  "equipment": [
    "box",
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "step",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [],
  "transferScore": 85,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 55,
  "recoveryCost": 47,
  "difficulty": 3,
  "blueprints": [
    "athletic-foundation",
    "strength",
    "hypertrophy",
    "hybrid",
    "performance",
    "running",
    "hyrox",
    "fat-loss",
    "longevity"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Box height allows knee-over-toe for Step-Up",
    "Drive through whole foot on step-up",
    "Lower under control — no dropping"
  ],
  "execution": [
    "Drive through whole foot — no push-off back leg",
    "Stand tall at top — full hip extension",
    "Lower under control"
  ],
  "coachingCues": [
    "Drive through whole front foot",
    "Minimal push from back leg",
    "Control down"
  ],
  "commonMistakes": [
    "Pushing off back leg",
    "Knee valgus",
    "Heel lifting on box"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "split-squat"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "weighted-step-up"
  ],
  "regressions": [
    "split-squat"
  ],
  "alternatives": [
    "high-box-step-up",
    "lateral-step-up"
  ],
  "prerequisites": [
    "Single-leg balance"
  ],
  "assessmentProtocol": [
    "Screen: Single-leg balance",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: split-squat if form breaks"
  ]
} as MasterExercise;
