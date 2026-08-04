import type { MasterExercise } from "../../../../types/masterExercise";

export const lacrosseBallFoot: MasterExercise = {
  "version": 1,
  "id": "lacrosse-ball-foot",
  "slug": "lacrosse-ball-foot",
  "name": "Lacrosse Ball Foot Release",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Soft Tissue",
  "category": "warmup",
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
  "fatigueCost": 6,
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
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for Lacrosse Ball Foot Release with stable base"
  ],
  "execution": [
    "Execute Lacrosse Ball Foot Release with control and full intent"
  ],
  "coachingCues": [
    "Seated or standing support",
    "Slow pressure on arch",
    "Avoid sharp heel pain"
  ],
  "commonMistakes": [
    "Standing on ball full weight day one",
    "Rolling bruised tissue",
    "Replacing foot strengthening"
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
      "swapTo": "foam-roll-calves"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "toe-yoga"
  ],
  "regressions": [
    "foam-roll-calves"
  ],
  "alternatives": [
    "foot-intrinsic-raise",
    "short-foot-drill"
  ],
  "prerequisites": [
    "Standing balance"
  ]
} as MasterExercise;
