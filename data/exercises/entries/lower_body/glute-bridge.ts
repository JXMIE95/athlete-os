import type { MasterExercise } from "../../../../types/masterExercise";

export const gluteBridge: MasterExercise = {
  "version": 1,
  "id": "glute-bridge",
  "slug": "glute-bridge",
  "name": "Glute Bridge",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Glute Bridge",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 95,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 30,
  "recoveryCost": 26,
  "difficulty": 1,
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
  "videoUrl": "https://www.youtube.com/watch?v=SEdqd1n0cvg",
  "setup": [
    "Hinge at hips — shins vertical for Glute Bridge",
    "Lats engaged; bar or load close to body",
    "Stop set when lumbar position cannot be maintained"
  ],
  "execution": [
    "Push hips back; feel hamstrings load",
    "Lock out with glutes — not lumbar extension",
    "Control eccentric on every rep"
  ],
  "coachingCues": [
    "Ribs down",
    "Drive through heels",
    "Pause squeeze at top"
  ],
  "commonMistakes": [
    "Hyperextending lumbar",
    "Pushing through toes",
    "No top pause"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "hip-hinge-dowel"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "single-leg-glute-bridge"
  ],
  "regressions": [
    "hip-hinge-dowel"
  ],
  "alternatives": [
    "barbell-hip-thrust",
    "frog-pump"
  ],
  "prerequisites": [
    "Supine hip extension"
  ],
  "assessmentProtocol": [
    "Screen: Supine hip extension",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: hip-hinge-dowel if form breaks"
  ]
} as MasterExercise;
