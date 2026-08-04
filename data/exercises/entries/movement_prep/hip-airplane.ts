import type { MasterExercise } from "../../../../types/masterExercise";

export const hipAirplane: MasterExercise = {
  "version": 1,
  "id": "hip-airplane",
  "slug": "hip-airplane",
  "name": "Hip Airplane",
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
    "develop_lower_force",
    "improve_skill"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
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
    "glutes",
    "hip_flexors"
  ],
  "secondaryMuscles": [
    "core",
    "hamstrings"
  ],
  "jointStress": {
    "hip": "moderate",
    "ankle": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 22,
  "recoveryCost": 12,
  "difficulty": 4,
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
    "develop_lower_force",
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=Zfr6wizR8rs",
  "setup": [
    "Set up for Hip Airplane with stable base"
  ],
  "execution": [
    "Execute Hip Airplane with control and full intent"
  ],
  "coachingCues": [
    "Single-leg hinge",
    "Rotate open and closed",
    "Control balance"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "hip",
    "ankle",
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "passive-to-active-hip",
    "loaded-atg-split-squat"
  ],
  "regressions": [
    "end-range-lift-off",
    "90-90-pigeon-lift"
  ],
  "alternatives": [
    "end-range-lift-off",
    "single-leg-rdl"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
