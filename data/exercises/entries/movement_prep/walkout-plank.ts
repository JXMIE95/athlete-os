import type { MasterExercise } from "../../../../types/masterExercise";

export const walkoutPlank: MasterExercise = {
  "version": 1,
  "id": "walkout-plank",
  "slug": "walkout-plank",
  "name": "Walkout to Plank",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Dynamic Warm-up",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "locomotion",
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
    "core"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 14,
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
  "videoUrl": "https://www.youtube.com/watch?v=-Mbr55h3BeQ",
  "setup": [
    "Set up for Walkout to Plank with stable base"
  ],
  "execution": [
    "Execute Walkout to Plank with control and full intent"
  ],
  "coachingCues": [
    "Plank before walkout back",
    "Ribs down at plank",
    "Controlled steps"
  ],
  "commonMistakes": [
    "Sagging hips",
    "Piking hips too high",
    "Hands too narrow"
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
      "swapTo": "down-dog-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "inchworm"
  ],
  "regressions": [
    "down-dog-prep"
  ],
  "alternatives": [
    "bear-crawl-prep",
    "push-up"
  ],
  "prerequisites": [
    "Hamstring tolerance"
  ]
} as MasterExercise;
