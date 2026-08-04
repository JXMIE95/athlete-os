import type { MasterExercise } from "../../../../types/masterExercise";

export const lateralHurdleHop: MasterExercise = {
  "version": 1,
  "id": "lateral-hurdle-hop",
  "slug": "lateral-hurdle-hop",
  "name": "Lateral Hurdle Hop",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Jumping",
  "category": "power",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "jump",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "power",
  "secondaryQualities": [
    "elasticity"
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
    "field",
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
    "Set up for Lateral Hurdle Hop with stable base"
  ],
  "execution": [
    "Execute Lateral Hurdle Hop with control and full intent"
  ],
  "coachingCues": [
    "Stay low over hurdles",
    "Push off outside leg",
    "Quiet lateral contacts"
  ],
  "commonMistakes": [
    "Crossing feet",
    "Hurdles too high",
    "Losing hip height"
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
      "swapTo": "hurdle-hop"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "continuous-hurdle-hop"
  ],
  "regressions": [
    "hurdle-hop"
  ],
  "alternatives": [
    "skater-hop",
    "lateral-bound"
  ],
  "prerequisites": [
    "Hurdle hop standard"
  ]
} as MasterExercise;
