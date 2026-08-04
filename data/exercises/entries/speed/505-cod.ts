import type { MasterExercise } from "../../../../types/masterExercise";

export const ex505Cod: MasterExercise = {
  "version": 1,
  "id": "505-cod",
  "slug": "505-cod",
  "name": "505 Change of Direction",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Change of Direction",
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
  "movementComplexity": 5,
  "skillLevel": 5,
  "primaryQuality": "change_of_direction",
  "secondaryQualities": [
    "deceleration",
    "speed",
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
    "Mark 5–0–5 m on court or turf",
    "Full recovery between reps (60–90s)",
    "Timing gates optional — focus on cut quality first"
  ],
  "execution": [
    "Sprint to far line; plant outside foot at 5m",
    "Push off inside leg — low hip, chest up",
    "Sprint back through start — decelerate after line"
  ],
  "coachingCues": [
    "Turn on inside leg",
    "Touch line if testing",
    "Explode out of turn"
  ],
  "commonMistakes": [
    "Wide plant losing time",
    "Standing up on turn",
    "Crossing feet on plant"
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
      "swapTo": "90-degree-cod"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "shuffle-decel"
  ],
  "regressions": [
    "90-degree-cod"
  ],
  "alternatives": [
    "pro-agility-shuttle",
    "reactive-cut-drill"
  ],
  "prerequisites": [
    "90-degree cut standard"
  ],
  "assessmentProtocol": [
    "Prerequisite: pro-agility-shuttle pain-free",
    "Pass: clean plant, no knee valgus, controlled decel",
    "Regress: lateral-shuffle-to-sprint"
  ]
} as MasterExercise;
