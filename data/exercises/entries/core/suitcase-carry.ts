import type { MasterExercise } from "../../../../types/masterExercise";

export const suitcaseCarry: MasterExercise = {
  "version": 1,
  "id": "suitcase-carry",
  "slug": "suitcase-carry",
  "name": "Suitcase Carry",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Carry",
  "category": "accessory",
  "equipment": [
    "dumbbell"
  ],
  "primaryGoal": "strength",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "work_capacity",
    "stability"
  ],
  "transferScore": 81,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "core",
    "shoulders"
  ],
  "secondaryMuscles": [
    "glutes",
    "back"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 30,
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
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=7vhuahWr6Lc",
  "setup": [
    "Clear 20–40m path for Suitcase Carry",
    "Brace before pick-up; tall posture throughout",
    "Match load to grip and trunk capacity"
  ],
  "execution": [
    "Short quick steps; shoulders packed",
    "Breathe behind brace — no breath holding",
    "Walk tall; stop before grip or trunk fails"
  ],
  "coachingCues": [
    "Shoulders level",
    "Resist lateral lean",
    "Walk smooth straight line"
  ],
  "commonMistakes": [
    "Hiking shoulder to ear",
    "Leaning toward load",
    "Rushing steps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "rack-march"
    }
  ],
  "loadModifiers": [
    "No dumbbells: use bodyweight carry regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "cross-body-carry"
  ],
  "regressions": [
    "rack-march"
  ],
  "alternatives": [
    "farmer-carry",
    "front-rack-carry"
  ],
  "prerequisites": [
    "Rack march standard"
  ],
  "assessmentProtocol": [
    "Screen: Rack march standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: rack-march if form breaks"
  ]
} as MasterExercise;
