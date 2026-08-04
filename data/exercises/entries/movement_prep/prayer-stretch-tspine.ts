import type { MasterExercise } from "../../../../types/masterExercise";

export const prayerStretchTspine: MasterExercise = {
  "version": 1,
  "id": "prayer-stretch-tspine",
  "slug": "prayer-stretch-tspine",
  "name": "Prayer Stretch T-Spine",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Thoracic Mobility",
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
    "back"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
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
    "Set up for Prayer Stretch T-Spine with stable base"
  ],
  "execution": [
    "Execute Prayer Stretch T-Spine with control and full intent"
  ],
  "coachingCues": [
    "Sit hips to heels",
    "Reach hands long",
    "Breathe into upper back"
  ],
  "commonMistakes": [
    "Lumbar flexion only",
    "Elbows wide collapsing",
    "Static without active extension after"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 3,
      "swapTo": "thoracic-extension-roller"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "childs-pose-rock"
  ],
  "regressions": [
    "thoracic-extension-roller"
  ],
  "alternatives": [
    "down-dog-prep",
    "open-book-stretch"
  ],
  "prerequisites": [
    "Hip flexion tolerance"
  ]
} as MasterExercise;
