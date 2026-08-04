import type { MasterExercise } from "../../../../types/masterExercise";

export const foamRollQuads: MasterExercise = {
  "version": 1,
  "id": "foam-roll-quads",
  "slug": "foam-roll-quads",
  "name": "Foam Roll Quads",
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
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "Slow nasal breathing throughout Foam Roll Quads",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Foam Roll Quads",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Slow rolls not fast passes",
    "Pause on tender spots 20-30s",
    "Breathe through discomfort"
  ],
  "commonMistakes": [
    "Rolling directly on knee",
    "Max pressure day one",
    "Replacing strength work with rolling only"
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
      "swapTo": "lacrosse-ball-quad"
    }
  ],
  "loadModifiers": [
    "No band or roller: use manual stretch or isometric from graph",
    "Reduce duration 30% when readiness amber",
    "Swap to pain modifier exercise when pain ≥3/10"
  ],
  "progressions": [
    "foam-roll-hip-flexor"
  ],
  "regressions": [
    "lacrosse-ball-quad"
  ],
  "alternatives": [
    "couch-stretch-prep",
    "half-kneeling-hip-flexor-mob"
  ],
  "prerequisites": [
    "Pressure tolerance"
  ],
  "assessmentProtocol": [
    "Screen: Pressure tolerance",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: lacrosse-ball-quad if form breaks"
  ]
} as MasterExercise;
