import type { MasterExercise } from "../../../../types/masterExercise";

export const ankleBouncePrep: MasterExercise = {
  "version": 1,
  "id": "ankle-bounce-prep",
  "slug": "ankle-bounce-prep",
  "name": "Ankle Bounce Prep",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Foot & Ankle",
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
    "calves"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "ankle": "low",
    "knee": "low"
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
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for Ankle Bounce Prep with stable base"
  ],
  "execution": [
    "Execute Ankle Bounce Prep with control and full intent"
  ],
  "coachingCues": [
    "Stiff quick contacts",
    "Minimal knee bend",
    "Stay tall"
  ],
  "commonMistakes": [
    "Knee-dominant bouncing",
    "Too much volume",
    "Soft long ground contact"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "ankle",
      "action": "swap",
      "severity": 3,
      "swapTo": "pogo-hop"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "ankle-bounces"
  ],
  "regressions": [
    "pogo-hop"
  ],
  "alternatives": [
    "calf-raise",
    "touchdown-skip-prep"
  ],
  "prerequisites": [
    "Calf raise standard"
  ]
} as MasterExercise;
