import type { MasterExercise } from "../../../../types/masterExercise";

export const stickLanding: MasterExercise = {
  "version": 1,
  "id": "stick-landing",
  "slug": "stick-landing",
  "name": "Stick Landing",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Landing",
  "category": "power",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "decelerate",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "deceleration",
  "secondaryQualities": [
    "balance",
    "stability"
  ],
  "transferScore": 86,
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
    "core",
    "hamstrings"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 40,
  "recoveryCost": 34,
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
    "field",
    "court",
    "olympic"
  ],
  "missionCompatibility": [
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=09yR5a4u-6A",
  "setup": [
    "Landing zone clear for Stick Landing",
    "Start from low box or submax height",
    "Stick landing before progressing height"
  ],
  "execution": [
    "Land soft — hip, knee, ankle absorb",
    "Stick 2s before resetting",
    "Stop when contact gets loud or stiff"
  ],
  "coachingCues": [
    "Hold 2-3 sec on landing",
    "Knees over toes",
    "Quiet feet"
  ],
  "commonMistakes": [
    "Wobbling out of hold",
    "Feet too narrow",
    "Trunk folding forward"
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
      "swapTo": "drop-landing"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "single-leg-landing"
  ],
  "regressions": [
    "drop-landing"
  ],
  "alternatives": [
    "landing-hold",
    "altitude-landing"
  ],
  "prerequisites": [
    "Drop landing standard"
  ],
  "assessmentProtocol": [
    "Screen: Drop landing standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: drop-landing if form breaks"
  ]
} as MasterExercise;
