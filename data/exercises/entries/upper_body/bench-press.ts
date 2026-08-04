import type { MasterExercise } from "../../../../types/masterExercise";

export const benchPress: MasterExercise = {
  "version": 1,
  "id": "bench-press",
  "slug": "bench-press",
  "name": "Bench Press",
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
  "movementComplexity": 4,
  "skillLevel": 4,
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
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=gRVjAtPip0Y",
  "setup": [
    "Set scapula — depressed and slightly retracted for Bench Press",
    "Stack ribs over pelvis; full ROM without flare",
    "Grip width allows vertical forearm at bottom"
  ],
  "execution": [
    "Press through full ROM without rib flare",
    "Elbows track 30–45° from torso",
    "Stop 1–2 reps before form breakdown"
  ],
  "coachingCues": [
    "Shoulder blades pinched",
    "Bar to lower chest",
    "Feet driving floor"
  ],
  "commonMistakes": [
    "Flaring elbows",
    "Bouncing bar",
    "Butt lifting"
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
      "swapTo": "floor-press"
    }
  ],
  "loadModifiers": [
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "close-grip-bench"
  ],
  "regressions": [
    "floor-press"
  ],
  "alternatives": [
    "incline-bench-press",
    "dumbbell-bench-press"
  ],
  "prerequisites": [
    "Floor press or push-up strength"
  ],
  "assessmentProtocol": [
    "Screen: Floor press or push-up strength",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: floor-press if form breaks"
  ]
} as MasterExercise;
