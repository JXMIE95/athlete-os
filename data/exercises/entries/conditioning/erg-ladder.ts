import type { MasterExercise } from "../../../../types/masterExercise";

export const ergLadder: MasterExercise = {
  "version": 1,
  "id": "erg-ladder",
  "slug": "erg-ladder",
  "name": "Erg Ladder",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Mixed Modal",
  "category": "conditioning",
  "equipment": [
    "machine",
    "bike",
    "ski_erg"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_capacity"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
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
    "quads"
  ],
  "secondaryMuscles": [
    "shoulders",
    "glutes"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 70,
  "recoveryCost": 52,
  "difficulty": 4,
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
    "develop_capacity"
  ],
  "coachingTier": "extended",
  "videoUrl": "https://www.youtube.com/watch?v=GZbfZ033f74",
  "setup": [
    "Set up for Erg Ladder with stable base"
  ],
  "execution": [
    "Execute Erg Ladder with control and full intent"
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
    "lower_back"
  ],
  "painModifiers": [],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "mixed-modal-conditioning"
  ],
  "regressions": [
    "rower-interval"
  ],
  "alternatives": [
    "assault-bike-interval"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
