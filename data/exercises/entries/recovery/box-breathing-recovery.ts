import type { MasterExercise } from "../../../../types/masterExercise";

export const boxBreathingRecovery: MasterExercise = {
  "version": 1,
  "id": "box-breathing-recovery",
  "slug": "box-breathing-recovery",
  "name": "Box Breathing Recovery",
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
  "transferScore": 91,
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
    "Slow nasal breathing throughout Box Breathing Recovery",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Box Breathing Recovery",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "4-4-4-4 cadence",
    "Eyes closed optional",
    "5-10 rounds"
  ],
  "commonMistakes": [
    "Over-breathing",
    "Dizziness ignored",
    "Replacing sleep"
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
      "swapTo": "recovery-walk"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "parasympathetic-breathing"
  ],
  "regressions": [
    "recovery-walk"
  ],
  "alternatives": [
    "legs-up-wall",
    "diaphragmatic-breathing"
  ],
  "prerequisites": [
    "Post high arousal"
  ],
  "assessmentProtocol": [
    "Screen: Post high arousal",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: recovery-walk if form breaks"
  ]
} as MasterExercise;
