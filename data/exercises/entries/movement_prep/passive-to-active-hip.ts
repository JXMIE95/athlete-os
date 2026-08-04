import type { MasterExercise } from "../../../../types/masterExercise";

export const passiveToActiveHip: MasterExercise = {
  "version": 1,
  "id": "passive-to-active-hip",
  "slug": "passive-to-active-hip",
  "name": "Passive-to-Active Hip",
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
    "hip": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 18,
  "recoveryCost": 10,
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
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Set up for Passive-to-Active Hip with stable base"
  ],
  "execution": [
    "Execute Passive-to-Active Hip with control and full intent"
  ],
  "coachingCues": [
    "Use strap for passive range",
    "Lift into range actively",
    "Hold 2-3 seconds"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "hip"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "hip-airplane",
    "loaded-atg-split-squat"
  ],
  "regressions": [
    "half-kneeling-hip-flexor",
    "90-90-pigeon-lift"
  ],
  "alternatives": [
    "end-range-lift-off",
    "couch-stretch"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
