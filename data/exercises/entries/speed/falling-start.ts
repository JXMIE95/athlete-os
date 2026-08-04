import type { MasterExercise } from "../../../../types/masterExercise";

export const fallingStart: MasterExercise = {
  "version": 1,
  "id": "falling-start",
  "slug": "falling-start",
  "name": "Falling Start",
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
  "movementComplexity": 2,
  "skillLevel": 2,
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
  "fatigueCost": 35,
  "recoveryCost": 26,
  "difficulty": 2,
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Mark distance; spikes or flats per surface for Falling Start",
    "Full walk-back recovery between reps",
    "Film first rep — posture and arm action check"
  ],
  "execution": [
    "Accelerate progressively — no rushed first steps",
    "Stay tall through finish; decelerate under control",
    "Full recovery before next rep"
  ],
  "coachingCues": [
    "Lean from ankles",
    "First step drives back",
    "Rise gradually over 10m"
  ],
  "commonMistakes": [
    "Bending at waist",
    "First step too short",
    "Popping upright early"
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
      "swapTo": "march-skip"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "3-point-start"
  ],
  "regressions": [
    "march-skip"
  ],
  "alternatives": [
    "wall-drill",
    "acceleration-sprint"
  ],
  "prerequisites": [
    "March-skip mechanics"
  ],
  "assessmentProtocol": [
    "Screen: March-skip mechanics",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: march-skip if form breaks"
  ]
} as MasterExercise;
