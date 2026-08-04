import type { MasterExercise } from "../../../../types/masterExercise";

export const accelerationSprint: MasterExercise = {
  "version": 1,
  "id": "acceleration-sprint",
  "slug": "acceleration-sprint",
  "name": "Acceleration Sprint",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Acceleration",
  "category": "skill",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "skill",
  "movementPattern": "sprint",
  "movementIntent": [
    "improve_skill",
    "develop_power"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "acceleration",
  "secondaryQualities": [],
  "transferScore": 84,
  "programming": {
    "repRange": "10-30m or 3-8 reps",
    "setRange": "4-8",
    "tempo": "quality contacts",
    "rpe": "7-9",
    "rest": "full walk-back",
    "frequency": "2-4×/week"
  },
  "primaryMuscles": [
    "glutes",
    "hamstrings",
    "calves"
  ],
  "secondaryMuscles": [
    "hip_flexors",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "moderate",
    "lowerBack": "low"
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
    "court",
    "combat"
  ],
  "missionCompatibility": [
    "improve_skill",
    "develop_power"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Mark distance; spikes or flats per surface for Acceleration Sprint",
    "Full walk-back recovery between reps",
    "Film first rep — posture and arm action check"
  ],
  "execution": [
    "Accelerate progressively — no rushed first steps",
    "Stay tall through finish; decelerate under control",
    "Full recovery before next rep"
  ],
  "coachingCues": [
    "Low shin angles early",
    "Punch knees forward",
    "Full rest between reps"
  ],
  "commonMistakes": [
    "Standing upright at 5m",
    "Reaching with strides",
    "Insufficient recovery"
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
      "swapTo": "block-start"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "10m-sprint"
  ],
  "regressions": [
    "block-start"
  ],
  "alternatives": [
    "20m-sprint",
    "resisted-sprint"
  ],
  "prerequisites": [
    "Block or 3-point start base"
  ],
  "assessmentProtocol": [
    "Screen: Block or 3-point start base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: block-start if form breaks"
  ]
} as MasterExercise;
