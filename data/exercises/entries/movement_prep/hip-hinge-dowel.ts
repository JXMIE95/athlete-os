import type { MasterExercise } from "../../../../types/masterExercise";

export const hipHingeDowel: MasterExercise = {
  "version": 1,
  "id": "hip-hinge-dowel",
  "slug": "hip-hinge-dowel",
  "name": "Hip Hinge Dowel",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Activation",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_lower_force"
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
    "quads"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
  "fatigueCost": 24,
  "recoveryCost": 18,
  "difficulty": 1,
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
    "develop_lower_force"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=FnCmf-bXCGM",
  "setup": [
    "Hinge at hips — shins vertical for Hip Hinge Dowel",
    "Lats engaged; bar or load close to body",
    "Stop set when lumbar position cannot be maintained"
  ],
  "execution": [
    "Push hips back; feel hamstrings load",
    "Lock out with glutes — not lumbar extension",
    "Control eccentric on every rep"
  ],
  "coachingCues": [
    "Own hinge position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rounding lumbar spine",
    "Squatting the hinge",
    "Hyperextending at lockout"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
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
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "glute-bridge"
  ],
  "regressions": [
    "glute-bridge"
  ],
  "alternatives": [
    "cat-cow"
  ],
  "prerequisites": [
    "Neutral spine awareness"
  ],
  "assessmentProtocol": [
    "Screen: Neutral spine awareness",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: glute-bridge if form breaks"
  ]
} as MasterExercise;
