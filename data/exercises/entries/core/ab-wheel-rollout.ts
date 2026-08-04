import type { MasterExercise } from "../../../../types/masterExercise";

export const abWheelRollout: MasterExercise = {
  "version": 1,
  "id": "ab-wheel-rollout",
  "slug": "ab-wheel-rollout",
  "name": "Ab Wheel Rollout",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Core",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "core",
  "movementIntent": [
    "develop_lower_force"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "stability",
    "robustness"
  ],
  "transferScore": 80,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "core"
  ],
  "secondaryMuscles": [
    "shoulders",
    "back"
  ],
  "jointStress": {
    "lowerBack": "high",
    "shoulder": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 40,
  "recoveryCost": 28,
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
    "develop_lower_force"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=rqiTPdK1c_I",
  "setup": [
    "Set up for Ab Wheel Rollout with stable base and clear space",
    "Complete 1–2 warm-up sets before working intensity",
    "Confirm pain-free ROM before adding load"
  ],
  "execution": [
    "Execute Ab Wheel Rollout with control; stop before form breakdown"
  ],
  "coachingCues": [
    "Brace hard",
    "Roll out under control",
    "Do not sag hips"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "standing-rollout",
    "barbell-rollout"
  ],
  "regressions": [
    "plank",
    "dead-bug"
  ],
  "alternatives": [
    "plank",
    "hollow-hold"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ],
  "assessmentProtocol": [
    "Screen: Pain-free ROM",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: plank if form breaks"
  ]
} as MasterExercise;
