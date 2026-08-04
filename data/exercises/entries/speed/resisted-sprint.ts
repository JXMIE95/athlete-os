import type { MasterExercise } from "../../../../types/masterExercise";

export const resistedSprint: MasterExercise = {
  "version": 1,
  "id": "resisted-sprint",
  "slug": "resisted-sprint",
  "name": "Resisted Sprint",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Acceleration",
  "category": "skill",
  "equipment": [
    "sled"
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
    "team"
  ],
  "missionCompatibility": [
    "improve_skill",
    "develop_power"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Mark distance; spikes or flats per surface for Resisted Sprint",
    "Full walk-back recovery between reps",
    "Film first rep — posture and arm action check"
  ],
  "execution": [
    "Accelerate progressively — no rushed first steps",
    "Stay tall through finish; decelerate under control",
    "Full recovery before next rep"
  ],
  "coachingCues": [
    "Lean into resistance",
    "Same mechanics as free sprint",
    "Reduce load if form breaks"
  ],
  "commonMistakes": [
    "Too much resistance",
    "Short choppy steps",
    "Vertical torso"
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
      "swapTo": "10m-sprint"
    }
  ],
  "loadModifiers": [
    "No sled: use resisted sprint or hill sprint from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "sled-sprint"
  ],
  "regressions": [
    "10m-sprint"
  ],
  "alternatives": [
    "hill-sprint",
    "acceleration-sprint"
  ],
  "prerequisites": [
    "10m sprint standard"
  ],
  "assessmentProtocol": [
    "Screen: 10m sprint standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: 10m-sprint if form breaks"
  ]
} as MasterExercise;
