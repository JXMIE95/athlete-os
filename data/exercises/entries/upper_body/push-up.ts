import type { MasterExercise } from "../../../../types/masterExercise";

export const pushUp: MasterExercise = {
  "version": 1,
  "id": "push-up",
  "slug": "push-up",
  "name": "Push-Up",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Push",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "push",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "coordination"
  ],
  "transferScore": 93,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "chest",
    "triceps"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "low"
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
    "general",
    "field",
    "court",
    "combat",
    "team"
  ],
  "missionCompatibility": [
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=-Mbr55h3BeQ",
  "setup": [
    "Set scapula — depressed and slightly retracted for Push-Up",
    "Stack ribs over pelvis; full ROM without flare",
    "Grip width allows vertical forearm at bottom"
  ],
  "execution": [
    "Press through full ROM without rib flare",
    "Elbows track 30–45° from torso",
    "Stop 1–2 reps before form breakdown"
  ],
  "coachingCues": [
    "Body line head to heel",
    "Elbows 45°",
    "Full lockout"
  ],
  "commonMistakes": [
    "Hips sagging",
    "Elbows flaring 90°",
    "Half reps"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "scap-push-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "weighted-push-up"
  ],
  "regressions": [
    "scap-push-up"
  ],
  "alternatives": [
    "incline-push-up",
    "ring-push-up"
  ],
  "prerequisites": [
    "Plank and scap control"
  ],
  "assessmentProtocol": [
    "Screen: Plank and scap control",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: scap-push-up if form breaks"
  ]
} as MasterExercise;
