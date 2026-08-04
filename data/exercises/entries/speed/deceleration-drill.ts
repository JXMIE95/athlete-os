import type { MasterExercise } from "../../../../types/masterExercise";

export const decelerationDrill: MasterExercise = {
  "version": 1,
  "id": "deceleration-drill",
  "slug": "deceleration-drill",
  "name": "Deceleration Drill",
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
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "deceleration",
  "secondaryQualities": [
    "change_of_direction",
    "robustness"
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
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Set cones for Deceleration Drill — quality over speed early",
    "Athletic stance; hips low on plant",
    "Decelerate under control after each rep"
  ],
  "execution": [
    "Load inside leg on plant",
    "Explode out of cut — first steps matter",
    "Stay low through transition"
  ],
  "coachingCues": [
    "Lower hips on brake",
    "Short choppy steps into stop",
    "Stick hold 1 sec"
  ],
  "commonMistakes": [
    "Upright heel strike brake",
    "Knees caving on stop",
    "No stick hold"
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
      "swapTo": "stick-landing"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "braking-sprint"
  ],
  "regressions": [
    "stick-landing"
  ],
  "alternatives": [
    "shuffle-decel",
    "stop-and-go-sprint"
  ],
  "prerequisites": [
    "Stick landing standard"
  ],
  "assessmentProtocol": [
    "Screen: Stick landing standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: stick-landing if form breaks"
  ]
} as MasterExercise;
