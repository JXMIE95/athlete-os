import type { MasterExercise } from "../../../../types/masterExercise";

export const hangClean: MasterExercise = {
  "version": 1,
  "id": "hang-clean",
  "slug": "hang-clean",
  "name": "Hang Clean",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Olympic Lifting",
  "category": "power",
  "equipment": [
    "barbell"
  ],
  "primaryGoal": "power",
  "movementPattern": "hinge",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "power",
  "secondaryQualities": [
    "robustness"
  ],
  "transferScore": 87,
  "programming": {
    "repRange": "1-5",
    "setRange": "3-6",
    "tempo": "explosive intent",
    "rpe": "6-8",
    "rest": "2-4 min",
    "frequency": "2-3×/week when fresh"
  },
  "primaryMuscles": [
    "glutes",
    "hamstrings",
    "quads"
  ],
  "secondaryMuscles": [
    "shoulders",
    "core",
    "back"
  ],
  "jointStress": {
    "lowerBack": "moderate",
    "shoulder": "moderate",
    "knee": "moderate"
  },
  "mobilityRequirements": [
    "hip hinge pattern",
    "hamstring length"
  ],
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
    "combat",
    "olympic"
  ],
  "missionCompatibility": [
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=uUeV3LwisDI",
  "setup": [
    "Barbell on platform; hook grip optional",
    "Start position: hip-width, shoulders over bar",
    "Clear front rack space for catch"
  ],
  "execution": [
    "First pull: bar to mid-thigh with lats engaged",
    "Triple extension — shrug and pull under",
    "Catch in front rack; stand to complete"
  ],
  "coachingCues": [
    "Hips back to hang",
    "Explode hips vertical",
    "Fast elbows under bar"
  ],
  "commonMistakes": [
    "Early arm pull",
    "Bar looping out",
    "Soft catch in front rack"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "kb-goblet-clean"
    }
  ],
  "loadModifiers": [
    "No Olympic bar: use kettlebell or medicine ball alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "power-clean"
  ],
  "regressions": [
    "kb-goblet-clean"
  ],
  "alternatives": [
    "hang-power-clean",
    "clean-pull"
  ],
  "prerequisites": [
    "Goblet clean proficiency"
  ],
  "assessmentProtocol": [
    "Prerequisite: hang power clean × 3 clean",
    "Pass: catch in full rack, no press-out",
    "Regress: hang power clean or med-ball scoop toss"
  ]
} as MasterExercise;
