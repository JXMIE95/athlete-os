import type { MasterExercise } from "../../../../types/masterExercise";

export const depthDrop: MasterExercise = {
  "version": 1,
  "id": "depth-drop",
  "slug": "depth-drop",
  "name": "Depth Drop",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Landing",
  "category": "power",
  "equipment": [
    "box",
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "land",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "deceleration",
  "secondaryQualities": [],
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
    "core",
    "hamstrings"
  ],
  "jointStress": {
    "knee": "high",
    "ankle": "moderate"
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
  "videoUrl": "https://www.youtube.com/watch?v=09yR5a4u-6A",
  "setup": [
    "Set up for Depth Drop with stable base"
  ],
  "execution": [
    "Execute Depth Drop with control and full intent"
  ],
  "coachingCues": [
    "Step off box stick only",
    "No rebound yet",
    "Full foot contact"
  ],
  "commonMistakes": [
    "Jumping off box",
    "Adding jump too soon",
    "Knee valgus on contact"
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
      "swapTo": "altitude-landing"
    }
  ],
  "loadModifiers": [
    "No box: use squat jump or countermovement jump from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "landing-hold"
  ],
  "regressions": [
    "altitude-landing"
  ],
  "alternatives": [
    "depth-jump",
    "stick-landing"
  ],
  "prerequisites": [
    "Altitude landing standard"
  ]
} as MasterExercise;
