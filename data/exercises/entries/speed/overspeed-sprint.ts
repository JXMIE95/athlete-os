import type { MasterExercise } from "../../../../types/masterExercise";

export const overspeedSprint: MasterExercise = {
  "version": 1,
  "id": "overspeed-sprint",
  "slug": "overspeed-sprint",
  "name": "Overspeed Sprint",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "speed",
  "secondaryQualities": [],
  "transferScore": 90,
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
  "fatigueCost": 70,
  "recoveryCost": 53,
  "difficulty": 5,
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
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Set up for Overspeed Sprint with stable base"
  ],
  "execution": [
    "Execute Overspeed Sprint with control and full intent"
  ],
  "coachingCues": [
    "Downhill or band assist light",
    "Same mechanics faster",
    "Stop if form breaks"
  ],
  "commonMistakes": [
    "Too much assist",
    "Reaching with strides",
    "Running beyond form break"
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
      "swapTo": "flying-sprint"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "max-velocity-sprint"
  ],
  "regressions": [
    "flying-sprint"
  ],
  "alternatives": [
    "resisted-sprint",
    "30m-sprint"
  ],
  "prerequisites": [
    "Flying sprint standard"
  ]
} as MasterExercise;
