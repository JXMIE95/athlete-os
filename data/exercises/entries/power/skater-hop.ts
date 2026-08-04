import type { MasterExercise } from "../../../../types/masterExercise";

export const skaterHop: MasterExercise = {
  "version": 1,
  "id": "skater-hop",
  "slug": "skater-hop",
  "name": "Skater Hop",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Bounding",
  "category": "power",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "elasticity",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 78,
  "programming": {
    "repRange": "1-5",
    "setRange": "3-6",
    "tempo": "explosive intent",
    "rpe": "6-8",
    "rest": "2-4 min",
    "frequency": "2-3×/week when fresh"
  },
  "primaryMuscles": [
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 50,
  "recoveryCost": 43,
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
    "team",
    "court",
    "olympic"
  ],
  "missionCompatibility": [
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set up for Skater Hop with stable base"
  ],
  "execution": [
    "Execute Skater Hop with control and full intent"
  ],
  "coachingCues": [
    "Continuous lateral hops",
    "Soft landings",
    "Chest up"
  ],
  "commonMistakes": [
    "Feet crossing",
    "Knee valgus",
    "Too much speed early"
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
      "swapTo": "lateral-bound"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "power-skip"
  ],
  "regressions": [
    "lateral-bound"
  ],
  "alternatives": [
    "lateral-shuffle-to-sprint",
    "multi-direction-hop"
  ],
  "prerequisites": [
    "Lateral bound standard"
  ]
} as MasterExercise;
