import type { MasterExercise } from "../../../../types/masterExercise";

export const proAgilityShuttle: MasterExercise = {
  "version": 1,
  "id": "pro-agility-shuttle",
  "slug": "pro-agility-shuttle",
  "name": "Pro Agility Shuttle",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Agility",
  "category": "skill",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "skill",
  "movementPattern": "decelerate",
  "movementIntent": [
    "improve_skill",
    "develop_power"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "change_of_direction",
  "secondaryQualities": [
    "acceleration",
    "deceleration",
    "coordination"
  ],
  "transferScore": 83,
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
    "Set cones for Pro Agility Shuttle — quality over speed early",
    "Athletic stance; hips low on plant",
    "Decelerate under control after each rep"
  ],
  "execution": [
    "Load inside leg on plant",
    "Explode out of cut — first steps matter",
    "Stay low through transition"
  ],
  "coachingCues": [
    "Same mechanics tighter course",
    "Head up when possible",
    "Stick finish"
  ],
  "commonMistakes": [
    "Rounding cuts",
    "Decel too late",
    "Crossing feet"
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
      "swapTo": "pro-shuttle"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "t-drill"
  ],
  "regressions": [
    "pro-shuttle"
  ],
  "alternatives": [
    "y-agility-drill",
    "505-cod"
  ],
  "prerequisites": [
    "Pro shuttle standard"
  ],
  "assessmentProtocol": [
    "Screen: Pro shuttle standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: pro-shuttle if form breaks"
  ]
} as MasterExercise;
