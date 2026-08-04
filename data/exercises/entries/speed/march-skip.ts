import type { MasterExercise } from "../../../../types/masterExercise";

export const marchSkip: MasterExercise = {
  "version": 1,
  "id": "march-skip",
  "slug": "march-skip",
  "name": "March to Skip Drill",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Sprint Drills",
  "category": "skill",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "skill",
  "movementPattern": "locomotion",
  "movementIntent": [
    "improve_skill",
    "develop_power"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "skill",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 90,
  "programming": {
    "repRange": "10-30m or 3-8 reps",
    "setRange": "4-8",
    "tempo": "quality contacts",
    "rpe": "7-9",
    "rest": "full walk-back",
    "frequency": "2-4×/week"
  },
  "primaryMuscles": [
    "hip_flexors",
    "calves"
  ],
  "secondaryMuscles": [
    "glutes",
    "core"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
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
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "improve_skill",
    "develop_power"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=S4z_yVcwhzA",
  "setup": [
    "Clear 20–30m for March to Skip Drill; full recovery between reps",
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume"
  ],
  "execution": [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone"
  ],
  "coachingCues": [
    "March then progress skip",
    "Tall posture",
    "Rhythmic contacts"
  ],
  "commonMistakes": [
    "Overstriding skip",
    "Arms not synced",
    "Landing heavy"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "movement-prep"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "wall-drill"
  ],
  "regressions": [
    "movement-prep"
  ],
  "alternatives": [
    "a-skip",
    "high-knee-drill"
  ],
  "prerequisites": [
    "Movement prep complete"
  ],
  "assessmentProtocol": [
    "Screen: Movement prep complete",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: movement-prep if form breaks"
  ]
} as MasterExercise;
