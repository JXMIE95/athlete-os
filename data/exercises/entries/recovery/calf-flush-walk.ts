import type { MasterExercise } from "../../../../types/masterExercise";

export const calfFlushWalk: MasterExercise = {
  "version": 1,
  "id": "calf-flush-walk",
  "slug": "calf-flush-walk",
  "name": "Calf Flush Walk",
  "aliases": [],
  "databaseCategory": "recovery",
  "subcategory": "Recovery",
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
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Set up for Calf Flush Walk with stable base"
  ],
  "execution": [
    "Execute Calf Flush Walk with control and full intent"
  ],
  "coachingCues": [
    "Easy walk on balls of feet",
    "Relaxed arms",
    "5-10 min"
  ],
  "commonMistakes": [
    "Sprinting",
    "Ignoring sharp calf pain",
    "Replacing hydration sleep"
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
      "swapTo": "calf-stretch"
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
    "calf-stretch"
  ],
  "alternatives": [
    "foam-roll-calves",
    "ankle-cars"
  ],
  "prerequisites": [
    "Post calf loading"
  ]
} as MasterExercise;
