import type { MasterExercise } from "../../../../types/masterExercise";

export const worldsGreatestStretch: MasterExercise = {
  "version": 1,
  "id": "worlds-greatest-stretch",
  "slug": "worlds-greatest-stretch",
  "name": "World's Greatest Stretch",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Mobility",
  "category": "warmup",
  "equipment": [
    "bodyweight"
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
  "transferScore": 77,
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
  "recoveryCost": 3,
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Slow nasal breathing throughout World's Greatest Stretch",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout World's Greatest Stretch",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Back knee down for stability",
    "Elbow to instep then rotate",
    "Own each position 2-3s"
  ],
  "commonMistakes": [
    "Losing front knee stack",
    "Skipping thoracic reach",
    "Dropping into pain"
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
      "swapTo": "inchworm"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "deep-lunge-hip-mob"
  ],
  "regressions": [
    "inchworm"
  ],
  "alternatives": [
    "lateral-lunge-prep",
    "open-book-stretch"
  ],
  "prerequisites": [
    "Hip flexion tolerance"
  ],
  "assessmentProtocol": [
    "Screen: Hip flexion tolerance",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: inchworm if form breaks"
  ]
} as MasterExercise;
