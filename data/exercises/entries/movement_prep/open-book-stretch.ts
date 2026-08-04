import type { MasterExercise } from "../../../../types/masterExercise";

export const openBookStretch: MasterExercise = {
  "version": 1,
  "id": "open-book-stretch",
  "slug": "open-book-stretch",
  "name": "Open Book Stretch",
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
    "Set up for Open Book Stretch with stable base"
  ],
  "execution": [
    "Execute Open Book Stretch with control and full intent"
  ],
  "coachingCues": [
    "Knees bent 90° stacked",
    "Open top arm to ceiling",
    "Follow hand with eyes"
  ],
  "commonMistakes": [
    "Lumbar rotating not T-spine",
    "Forcing hand to floor",
    "Holding breath"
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
      "swapTo": "prone-scorpion"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "thread-the-needle"
  ],
  "regressions": [
    "prone-scorpion"
  ],
  "alternatives": [
    "cat-cow",
    "thoracic-extension-roller"
  ],
  "prerequisites": [
    "Side-lying comfort"
  ]
} as MasterExercise;
