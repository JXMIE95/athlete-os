import type { MasterExercise } from "../../../../types/masterExercise";

export const ladderLateralQuickFeet: MasterExercise = {
  "version": 1,
  "id": "ladder-lateral-quick-feet",
  "slug": "ladder-lateral-quick-feet",
  "name": "Ladder Lateral Quick Feet",
  "aliases": [],
  "databaseCategory": "speed",
  "subcategory": "Agility Ladder",
  "category": "skill",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "skill",
  "movementPattern": "locomotion",
  "movementIntent": [
    "improve_skill"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "skill",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 72,
  "programming": {
    "repRange": "10-30m or 3-8 reps",
    "setRange": "4-8",
    "tempo": "quality contacts",
    "rpe": "7-9",
    "rest": "full walk-back",
    "frequency": "2-4×/week"
  },
  "primaryMuscles": [
    "calves",
    "quads"
  ],
  "secondaryMuscles": [
    "glutes"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 32,
  "recoveryCost": 22,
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
    "improve_skill"
  ],
  "coachingTier": "extended",
  "videoUrl": "https://www.youtube.com/watch?v=fZoJVVuqY3U",
  "setup": [
    "Set up for Ladder Lateral Quick Feet with stable base"
  ],
  "execution": [
    "Execute Ladder Lateral Quick Feet with control and full intent"
  ],
  "coachingCues": [
    "Own locomotion position before adding load",
    "Quality reps — stop before breakdown",
    "Breathe behind brace; no breath holding"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle",
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "ladder-in-in-out-out"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "ladder-scissor"
  ],
  "regressions": [
    "ladder-in-in-out-out"
  ],
  "alternatives": [
    "lateral-shuffle-cod"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ]
} as MasterExercise;
