import type { MasterExercise } from "../../../../types/masterExercise";

export const singleLegRdl: MasterExercise = {
  "version": 1,
  "id": "single-leg-rdl",
  "slug": "single-leg-rdl",
  "name": "Single-Leg Romanian Deadlift",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Romanian Deadlift",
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
  "movementComplexity": 3,
  "skillLevel": 3,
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
    "hamstrings",
    "glutes"
  ],
  "secondaryMuscles": [
    "back",
    "core"
  ],
  "jointStress": {
    "lowerBack": "high",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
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
  "videoUrl": "https://www.youtube.com/watch?v=Zfr6wizR8rs",
  "setup": [
    "Hinge at hips — shins vertical for Single-Leg Romanian Deadlift",
    "Lats engaged; bar or load close to body",
    "Stop set when lumbar position cannot be maintained"
  ],
  "execution": [
    "Push hips back; feel hamstrings load",
    "Lock out with glutes — not lumbar extension",
    "Control eccentric on every rep"
  ],
  "coachingCues": [
    "Hips square",
    "Soft knee on stance leg",
    "Reach long through heel"
  ],
  "commonMistakes": [
    "Hip opening",
    "Rotating torso",
    "Loss of balance speeding up"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "dumbbell-romanian-deadlift"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "b-stance-rdl"
  ],
  "regressions": [
    "dumbbell-romanian-deadlift"
  ],
  "alternatives": [
    "single-leg-glute-bridge",
    "skater-squat"
  ],
  "prerequisites": [
    "Bilateral RDL standard"
  ],
  "assessmentProtocol": [
    "Screen: Bilateral RDL standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: dumbbell-romanian-deadlift if form breaks"
  ]
} as MasterExercise;
