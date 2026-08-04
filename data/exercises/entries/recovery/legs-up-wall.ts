import type { MasterExercise } from "../../../../types/masterExercise";

export const legsUpWall: MasterExercise = {
  "version": 1,
  "id": "legs-up-wall",
  "slug": "legs-up-wall",
  "name": "Legs Up Wall",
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
  "transferScore": 76,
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Slow nasal breathing throughout Legs Up Wall",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Legs Up Wall",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Hips close to wall",
    "Relax arms",
    "5-10 min"
  ],
  "commonMistakes": [
    "Neck tension",
    "Forcing legs straight if hamstring pull",
    "Doing before acute injury check"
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
      "swapTo": "parasympathetic-breathing"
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
    "parasympathetic-breathing"
  ],
  "alternatives": [
    "90-90-breathing-drill",
    "supine-breathing-hold"
  ],
  "prerequisites": [
    "Wall space"
  ],
  "assessmentProtocol": [
    "Screen: Wall space",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: parasympathetic-breathing if form breaks"
  ]
} as MasterExercise;
