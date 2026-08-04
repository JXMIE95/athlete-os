import type { MasterExercise } from "../../../../types/masterExercise";

export const landminePress: MasterExercise = {
  "version": 1,
  "id": "landmine-press",
  "slug": "landmine-press",
  "name": "Landmine Press",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Push",
  "category": "strength",
  "equipment": [
    "barbell"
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
  "transferScore": 88,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "shoulders",
    "triceps"
  ],
  "secondaryMuscles": [
    "core"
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
    "general"
  ],
  "missionCompatibility": [
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=7vhuahWr6Lc",
  "setup": [
    "Set scapula — depressed and slightly retracted for Landmine Press",
    "Stack ribs over pelvis; full ROM without flare",
    "Grip width allows vertical forearm at bottom"
  ],
  "execution": [
    "Press through full ROM without rib flare",
    "Elbows track 30–45° from torso",
    "Stop 1–2 reps before form breakdown"
  ],
  "coachingCues": [
    "Arc bar up",
    "Ribs down",
    "Full extension"
  ],
  "commonMistakes": [
    "Arching back",
    "Feet wrong",
    "Short ROM"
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
      "swapTo": "push-up"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "half-kneeling-landmine-press"
  ],
  "regressions": [
    "push-up"
  ],
  "alternatives": [
    "overhead-press",
    "incline-push-up"
  ],
  "prerequisites": [
    "Half-kneeling optional"
  ],
  "assessmentProtocol": [
    "Screen: Half-kneeling optional",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: push-up if form breaks"
  ]
} as MasterExercise;
