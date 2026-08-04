import type { MasterExercise } from "../../../../types/masterExercise";

export const assistedNordicCurl: MasterExercise = {
  "version": 1,
  "id": "assisted-nordic-curl",
  "slug": "assisted-nordic-curl",
  "name": "Assisted Nordic Curl",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Hamstrings",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "power"
  ],
  "transferScore": 79,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "hamstrings",
    "glutes"
  ],
  "secondaryMuscles": [
    "back",
    "core"
  ],
  "jointStress": {
    "lowerBack": "low",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 18,
  "recoveryCost": 15,
  "difficulty": 3,
  "blueprints": [
    "athletic-foundation",
    "longevity",
    "return-to-sport",
    "running",
    "hybrid",
    "strength",
    "performance"
  ],
  "sports": [
    "general"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=RS9yc3i69M8",
  "setup": [
    "Hinge at hips — shins vertical for Assisted Nordic Curl",
    "Lats engaged; bar or load close to body",
    "Stop set when lumbar position cannot be maintained"
  ],
  "execution": [
    "Push hips back; feel hamstrings load",
    "Lock out with glutes — not lumbar extension",
    "Control eccentric on every rep"
  ],
  "coachingCues": [
    "Band or partner assists at hips",
    "Control lowering slowly",
    "Hands catch at bottom"
  ],
  "commonMistakes": [
    "Falling uncontrolled",
    "Hips bending not hinging",
    "Skipping eccentric focus"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "knee"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "glute-bridge"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "nordic-curl"
  ],
  "regressions": [
    "glute-bridge"
  ],
  "alternatives": [
    "slider-hamstring-curl",
    "hip-hinge-dowel"
  ],
  "prerequisites": [
    "Glute bridge and hinge base"
  ],
  "assessmentProtocol": [
    "Screen: Glute bridge and hinge base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: glute-bridge if form breaks"
  ]
} as MasterExercise;
