import type { MasterExercise } from "../../../../types/masterExercise";

export const handstandPushUp: MasterExercise = {
  "version": 1,
  "id": "handstand-push-up",
  "slug": "handstand-push-up",
  "name": "Handstand Push-Up",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Vertical Push",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "push",
  "movementIntent": [
    "develop_lower_force"
  ],
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "coordination"
  ],
  "transferScore": 69,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "quads"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 84,
  "recoveryCost": 63,
  "difficulty": 5,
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
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=-Mbr55h3BeQ",
  "setup": [
    "Set up for Handstand Push-Up with stable base"
  ],
  "execution": [
    "Execute Handstand Push-Up with control and full intent"
  ],
  "coachingCues": [
    "Own push position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Ribs flare",
    "Elbows flare to 90°",
    "No scapular control"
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
      "swapTo": "single-arm-push-up"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "single-arm-push-up"
  ],
  "regressions": [
    "single-arm-push-up"
  ],
  "alternatives": [
    "pike-push-up"
  ],
  "prerequisites": [
    "Overhead stability",
    "Wall handstand"
  ]
} as MasterExercise;
