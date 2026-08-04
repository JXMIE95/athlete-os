import type { MasterExercise } from "../../../../types/masterExercise";

export const poolRecoverySwim: MasterExercise = {
  "version": 1,
  "id": "pool-recovery-swim",
  "slug": "pool-recovery-swim",
  "name": "Pool Recovery Swim",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Swimming",
  "category": "conditioning",
  "equipment": [
    "pool",
    "bodyweight"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "locomotion",
  "movementIntent": [
    "restore_recovery",
    "develop_capacity"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 60,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
  },
  "primaryMuscles": [
    "back",
    "shoulders"
  ],
  "secondaryMuscles": [
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 22,
  "recoveryCost": 12,
  "difficulty": 1,
  "blueprints": [
    "hybrid",
    "fat-loss",
    "running",
    "hyrox",
    "performance",
    "longevity"
  ],
  "sports": [
    "general",
    "running",
    "field",
    "team",
    "hyrox"
  ],
  "missionCompatibility": [
    "restore_recovery",
    "develop_capacity"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Set up for Pool Recovery Swim with stable base"
  ],
  "execution": [
    "Execute Pool Recovery Swim with control and full intent"
  ],
  "coachingCues": [
    "Own locomotion position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "swim-erg-zone2"
  ],
  "regressions": [
    "zone2-run"
  ],
  "alternatives": [
    "nasal-breathing-walk"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
