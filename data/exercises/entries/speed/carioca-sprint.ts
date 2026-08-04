import type { MasterExercise } from "../../../../types/masterExercise";

export const cariocaSprint: MasterExercise = {
  "version": 1,
  "id": "carioca-sprint",
  "slug": "carioca-sprint",
  "name": "Carioca Sprint",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Athletic Coordination",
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
  "primaryQuality": "coordination",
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
    "knee": "low",
    "ankle": "low"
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
  "videoUrl": "https://www.youtube.com/watch?v=S4z_yVcwhzA",
  "setup": [
    "Set up for Carioca Sprint with stable base"
  ],
  "execution": [
    "Execute Carioca Sprint with control and full intent"
  ],
  "coachingCues": [
    "Quick cross-over steps",
    "Stay on balls of feet",
    "Rotate hips not shoulders"
  ],
  "commonMistakes": [
    "Feet crossing too wide",
    "Flat feet",
    "Looking down"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "b-skip"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "multi-direction-hop"
  ],
  "regressions": [
    "b-skip"
  ],
  "alternatives": [
    "crossover-step-drill",
    "reactive-cut-drill"
  ],
  "prerequisites": [
    "B-skip and hip rotation base"
  ]
} as MasterExercise;
