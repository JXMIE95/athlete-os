import type { MasterExercise } from "../../../../types/masterExercise";

export const shuffleDecel: MasterExercise = {
  "version": 1,
  "id": "shuffle-decel",
  "slug": "shuffle-decel",
  "name": "Shuffle Deceleration",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Change of Direction",
  "category": "skill",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "skill",
  "movementPattern": "change_direction",
  "movementIntent": [
    "improve_skill",
    "develop_power"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "change_of_direction",
  "secondaryQualities": [],
  "transferScore": 85,
  "programming": {
    "repRange": "10-30m or 3-8 reps",
    "setRange": "4-8",
    "tempo": "quality contacts",
    "rpe": "7-9",
    "rest": "full walk-back",
    "frequency": "2-4×/week"
  },
  "primaryMuscles": [
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "core",
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 45,
  "recoveryCost": 34,
  "difficulty": 3,
  "blueprints": [
    "performance",
    "hybrid",
    "running",
    "athletic-foundation",
    "strength"
  ],
  "sports": [
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "improve_skill",
    "develop_power"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set up for Shuffle Deceleration with stable base"
  ],
  "execution": [
    "Execute Shuffle Deceleration with control and full intent"
  ],
  "coachingCues": [
    "Lateral shuffle then stick",
    "Hips low on stop",
    "Outside leg leads stop"
  ],
  "commonMistakes": [
    "Feet crossing on shuffle",
    "Upright on decel",
    "Knee valgus on stop"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "knee",
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "505-cod"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "c-curve-sprint"
  ],
  "regressions": [
    "505-cod"
  ],
  "alternatives": [
    "reactive-shuffle",
    "lateral-shuffle-cod"
  ],
  "prerequisites": [
    "505 COD base"
  ]
} as MasterExercise;
