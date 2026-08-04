import type { MasterExercise } from "../../../../types/masterExercise";

export const lateralShuffleToSprint: MasterExercise = {
  "version": 1,
  "id": "lateral-shuffle-to-sprint",
  "slug": "lateral-shuffle-to-sprint",
  "name": "Lateral Shuffle to Sprint",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Agility",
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
  "transferScore": 82,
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
    "court",
    "combat",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "improve_skill",
    "develop_power"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set cones for Lateral Shuffle to Sprint — quality over speed early",
    "Athletic stance; hips low on plant",
    "Decelerate under control after each rep"
  ],
  "execution": [
    "Load inside leg on plant",
    "Explode out of cut — first steps matter",
    "Stay low through transition"
  ],
  "coachingCues": [
    "Shuffle then open to sprint",
    "Low hips throughout",
    "First sprint step explosive"
  ],
  "commonMistakes": [
    "Standing up on transition",
    "Crossover step too wide",
    "Slow first step"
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
      "swapTo": "reactive-shuffle"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "lateral-shuffle-cod"
  ],
  "regressions": [
    "reactive-shuffle"
  ],
  "alternatives": [
    "step-out-throw",
    "skater-hop"
  ],
  "prerequisites": [
    "Reactive shuffle base"
  ],
  "assessmentProtocol": [
    "Screen: Reactive shuffle base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: reactive-shuffle if form breaks"
  ]
} as MasterExercise;
