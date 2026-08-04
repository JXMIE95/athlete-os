import type { MasterExercise } from "../../../../types/masterExercise";

export const bSkip: MasterExercise = {
  "version": 1,
  "id": "b-skip",
  "slug": "b-skip",
  "name": "B-Skip",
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
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "skill",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 85,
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
  "videoUrl": "https://www.youtube.com/watch?v=S4z_yVcwhzA",
  "setup": [
    "Clear 20–30m for B-Skip; full recovery between reps",
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume"
  ],
  "execution": [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone"
  ],
  "coachingCues": [
    "Extend leg before paw-down",
    "Active hamstring cue",
    "Same rhythm as A-skip"
  ],
  "commonMistakes": [
    "Kicking leg up high",
    "Losing posture",
    "Crossing midline"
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
      "swapTo": "a-skip"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "wicket-run"
  ],
  "regressions": [
    "a-skip"
  ],
  "alternatives": [
    "cycling-drill",
    "butt-kick-run"
  ],
  "prerequisites": [
    "A-skip standard"
  ],
  "assessmentProtocol": [
    "Screen: A-skip standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: a-skip if form breaks"
  ]
} as MasterExercise;
