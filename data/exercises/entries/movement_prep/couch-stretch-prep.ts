import type { MasterExercise } from "../../../../types/masterExercise";

export const couchStretchPrep: MasterExercise = {
  "version": 1,
  "id": "couch-stretch-prep",
  "slug": "couch-stretch-prep",
  "name": "Couch Stretch Prep",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Hip Flexor",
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
  "movementComplexity": 3,
  "skillLevel": 3,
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
    "hip_flexors"
  ],
  "secondaryMuscles": [
    "glutes",
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Slow nasal breathing throughout Couch Stretch Prep",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Couch Stretch Prep",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Upright torso glute engaged",
    "Progress foot height slowly",
    "Breathe in stretch"
  ],
  "commonMistakes": [
    "Lumbar hyperextension",
    "Knee compressive pain",
    "Max depth day one"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "hip"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "half-kneeling-hip-flexor-mob"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "standing-hip-flexor-march"
  ],
  "regressions": [
    "half-kneeling-hip-flexor-mob"
  ],
  "alternatives": [
    "half-kneeling-hip-flexor-mob",
    "atg-split-squat"
  ],
  "prerequisites": [
    "Half-kneeling hip flexor mob"
  ],
  "assessmentProtocol": [
    "Screen: Half-kneeling hip flexor mob",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: half-kneeling-hip-flexor-mob if form breaks"
  ]
} as MasterExercise;
