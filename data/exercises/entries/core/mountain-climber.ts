import type { MasterExercise } from "../../../../types/masterExercise";

export const mountainClimber: MasterExercise = {
  "version": 1,
  "id": "mountain-climber",
  "slug": "mountain-climber",
  "name": "Mountain Climber",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Extension",
  "category": "accessory",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "core",
  "movementIntent": [
    "develop_capacity",
    "develop_lower_force"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "stability",
    "robustness"
  ],
  "transferScore": 55,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
  },
  "primaryMuscles": [
    "core",
    "hip_flexors"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 25,
  "difficulty": 2,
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
    "develop_capacity",
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=6TKktamzq4o",
  "setup": [
    "Set up for Mountain Climber with stable base"
  ],
  "execution": [
    "Execute Mountain Climber with control and full intent"
  ],
  "coachingCues": [
    "Own brace position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Rushing reps",
    "Sacrificing position for load",
    "Ignoring pain signals"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "bear-crawl"
  ],
  "regressions": [
    "plank"
  ],
  "alternatives": [
    "dead-bug"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
