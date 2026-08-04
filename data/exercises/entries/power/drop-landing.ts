import type { MasterExercise } from "../../../../types/masterExercise";

export const dropLanding: MasterExercise = {
  "version": 1,
  "id": "drop-landing",
  "slug": "drop-landing",
  "name": "Drop Landing",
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
    "elasticity",
    "robustness"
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
    "Landing zone clear for Drop Landing",
    "Start from low box or submax height",
    "Stick landing before progressing height"
  ],
  "execution": [
    "Land soft — hip, knee, ankle absorb",
    "Stick 2s before resetting",
    "Stop when contact gets loud or stiff"
  ],
  "coachingCues": [
    "Step off low height",
    "Land in athletic stance",
    "Absorb through hips"
  ],
  "commonMistakes": [
    "Jumping off box",
    "Stiff leg landing",
    "Knees collapsing inward"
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
      "swapTo": "ankle-bounce-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "stick-landing"
  ],
  "regressions": [
    "ankle-bounce-prep"
  ],
  "alternatives": [
    "snap-down",
    "stick-landing"
  ],
  "prerequisites": [
    "Low box or step tolerance"
  ],
  "assessmentProtocol": [
    "Screen: Low box or step tolerance",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: ankle-bounce-prep if form breaks"
  ]
} as MasterExercise;
