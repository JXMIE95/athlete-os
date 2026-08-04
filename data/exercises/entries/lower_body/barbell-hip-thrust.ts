import type { MasterExercise } from "../../../../types/masterExercise";

export const barbellHipThrust: MasterExercise = {
  "version": 1,
  "id": "barbell-hip-thrust",
  "slug": "barbell-hip-thrust",
  "name": "Barbell Hip Thrust",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Hip Thrust",
  "category": "strength",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "power"
  ],
  "transferScore": 89,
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
  "fatigueCost": 75,
  "recoveryCost": 64,
  "difficulty": 4,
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
    "Hinge at hips — shins vertical for Barbell Hip Thrust",
    "Lats engaged; bar or load close to body",
    "Stop set when lumbar position cannot be maintained"
  ],
  "execution": [
    "Push hips back; feel hamstrings load",
    "Lock out with glutes — not lumbar extension",
    "Control eccentric on every rep"
  ],
  "coachingCues": [
    "Upper back on bench",
    "Chin tucked",
    "Full lockout hips"
  ],
  "commonMistakes": [
    "Hyperextending at top",
    "Feet too far forward",
    "Neck cranking back"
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
      "swapTo": "glute-bridge"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "single-leg-hip-thrust"
  ],
  "regressions": [
    "glute-bridge"
  ],
  "alternatives": [
    "hip-thrust-machine",
    "dumbbell-hip-thrust"
  ],
  "prerequisites": [
    "Glute bridge standard"
  ],
  "assessmentProtocol": [
    "Screen: Glute bridge standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: glute-bridge if form breaks"
  ]
} as MasterExercise;
