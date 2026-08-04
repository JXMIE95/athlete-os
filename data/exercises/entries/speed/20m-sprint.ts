import type { MasterExercise } from "../../../../types/masterExercise";

export const ex20mSprint: MasterExercise = {
  "version": 1,
  "id": "20m-sprint",
  "slug": "20m-sprint",
  "name": "20m Sprint",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Top Speed",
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
  "primaryQuality": "speed",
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
    "Mark distance; spikes or flats per surface for 20m Sprint",
    "Full walk-back recovery between reps",
    "Film first rep — posture and arm action check"
  ],
  "execution": [
    "Accelerate progressively — no rushed first steps",
    "Stay tall through finish; decelerate under control",
    "Full recovery before next rep"
  ],
  "coachingCues": [
    "Max intent through 20m",
    "Full recovery between",
    "Same start each rep"
  ],
  "commonMistakes": [
    "Insufficient rest",
    "Form breakdown at end",
    "Slow start habit"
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
      "swapTo": "build-up-sprint"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "30m-sprint"
  ],
  "regressions": [
    "build-up-sprint"
  ],
  "alternatives": [
    "10m-sprint",
    "max-velocity-sprint"
  ],
  "prerequisites": [
    "Build-up sprint standard"
  ],
  "assessmentProtocol": [
    "Screen: Build-up sprint standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: build-up-sprint if form breaks"
  ]
} as MasterExercise;
