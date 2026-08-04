import type { MasterExercise } from "../../../../types/masterExercise";

export const scapPushUp: MasterExercise = {
  "version": 1,
  "id": "scap-push-up",
  "slug": "scap-push-up",
  "name": "Scap Push-Up",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Robustness",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "mobility",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 77,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "shoulders"
  ],
  "secondaryMuscles": [
    "core",
    "calves"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 15,
  "recoveryCost": 13,
  "difficulty": 2,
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
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Slow nasal breathing throughout Scap Push-Up",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Scap Push-Up",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Arms straight only scap moves",
    "Protract and retract fully",
    "Neck relaxed"
  ],
  "commonMistakes": [
    "Bending elbows",
    "Hips sagging in plank",
    "Shrugging on protraction"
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
      "swapTo": "wall-slide"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "band-pull-apart"
  ],
  "regressions": [
    "wall-slide"
  ],
  "alternatives": [
    "face-pull",
    "plank"
  ],
  "prerequisites": [
    "Wall slide or plank base"
  ],
  "assessmentProtocol": [
    "Screen: Wall slide or plank base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: wall-slide if form breaks"
  ]
} as MasterExercise;
