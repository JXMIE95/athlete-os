import type { MasterExercise } from "../../../../types/masterExercise";

export const levatorScapStretch: MasterExercise = {
  "version": 1,
  "id": "levator-scap-stretch",
  "slug": "levator-scap-stretch",
  "name": "Levator Scapulae Stretch",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Neck",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "mobility",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 52,
  "programming": {
    "repRange": "5-12",
    "setRange": "2-4",
    "tempo": "slow owned ROM",
    "rpe": "4-6",
    "rest": "30-60 sec",
    "frequency": "daily or pre-session"
  },
  "primaryMuscles": [
    "shoulders"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 8,
  "recoveryCost": 3,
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
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Levator Scapulae Stretch with stable base"
  ],
  "execution": [
    "Execute Levator Scapulae Stretch with control and full intent"
  ],
  "coachingCues": [
    "Nose toward armpit angle",
    "Gentle hand assist",
    "Shoulder down"
  ],
  "commonMistakes": [
    "Cranking head",
    "Pain radiating to arm",
    "Bouncing stretch"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 3,
      "swapTo": "chin-tuck"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "upper-trap-stretch"
  ],
  "regressions": [
    "chin-tuck"
  ],
  "alternatives": [
    "cervical-rotation-mob",
    "thread-the-needle"
  ],
  "prerequisites": [
    "Seated support"
  ]
} as MasterExercise;
