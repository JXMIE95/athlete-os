import type { MasterExercise } from "../../../../types/masterExercise";

export const endRangeLiftOff: MasterExercise = {
  "version": 1,
  "id": "end-range-lift-off",
  "slug": "end-range-lift-off",
  "name": "End-Range Lift-Off",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Mobility",
  "category": "mobility",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
    "improve_mobility",
    "develop_lower_force"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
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
    "hip_flexors",
    "glutes"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "hip": "moderate",
    "shoulder": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 15,
  "recoveryCost": 8,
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
    "improve_mobility",
    "develop_lower_force"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=L_xrDAtykMI",
  "setup": [
    "Set up for End-Range Lift-Off with stable base"
  ],
  "execution": [
    "Execute End-Range Lift-Off with control and full intent"
  ],
  "coachingCues": [
    "Hold end range",
    "Lift limb off support",
    "Small controlled reps"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "hip",
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "hip-airplane",
    "passive-to-active-hip"
  ],
  "regressions": [
    "hip-cars",
    "90-90-pigeon-lift"
  ],
  "alternatives": [
    "90-90-pigeon-lift",
    "hip-cars"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
