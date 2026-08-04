import type { MasterExercise } from "../../../../types/masterExercise";

export const nervousSystemWalkReset: MasterExercise = {
  "version": 1,
  "id": "nervous-system-walk-reset",
  "slug": "nervous-system-walk-reset",
  "name": "Nervous System Walk Reset",
  "aliases": [],
  "databaseCategory": "recovery",
  "subcategory": "Reset Drills",
  "category": "mobility",
  "equipment": [
    "none"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "mobility",
  "movementIntent": [
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "mobility",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 52,
  "programming": {
    "repRange": "5-12",
    "setRange": "2-4",
    "tempo": "slow owned ROM",
    "rpe": "4-6",
    "rest": "30-60 sec",
    "frequency": "daily or pre-session"
  },
  "primaryMuscles": [
    "core"
  ],
  "secondaryMuscles": [
    "hip_flexors"
  ],
  "jointStress": {
    "knee": "low",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 8,
  "recoveryCost": 2,
  "difficulty": 1,
  "blueprints": [
    "athletic-foundation",
    "longevity",
    "return-to-sport",
    "running",
    "hybrid",
    "strength",
    "performance"
  ],
  "sports": [
    "general",
    "running",
    "field",
    "team"
  ],
  "missionCompatibility": [
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Set up for Nervous System Walk Reset with stable base"
  ],
  "execution": [
    "Execute Nervous System Walk Reset with control and full intent"
  ],
  "coachingCues": [
    "Slow walk nasal breath",
    "No music optional",
    "10 min"
  ],
  "commonMistakes": [
    "Phone scrolling",
    "Caffeine stacked",
    "Walk too fast"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 3,
      "swapTo": "nasal-breathing-walk"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "recovery-walk"
  ],
  "regressions": [
    "nasal-breathing-walk"
  ],
  "alternatives": [
    "parasympathetic-breathing",
    "session-close-breath"
  ],
  "prerequisites": [
    "Outdoor or treadmill"
  ]
} as MasterExercise;
