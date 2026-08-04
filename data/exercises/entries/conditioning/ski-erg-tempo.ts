import type { MasterExercise } from "../../../../types/masterExercise";

export const skiErgTempo: MasterExercise = {
  "version": 1,
  "id": "ski-erg-tempo",
  "slug": "ski-erg-tempo",
  "name": "Ski Erg Tempo",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Ski",
  "category": "conditioning",
  "equipment": [
    "ski_erg"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_capacity",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "endurance",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 82,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
  },
  "primaryMuscles": [
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "core",
    "hamstrings"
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
    "hybrid",
    "fat-loss",
    "running",
    "hyrox",
    "performance",
    "longevity"
  ],
  "sports": [
    "general",
    "running",
    "field",
    "team",
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "standard",
  "videoUrl": "https://www.youtube.com/watch?v=taO8kKsx448",
  "setup": [
    "Set up for Ski Erg Tempo with stable base"
  ],
  "execution": [
    "Execute Ski Erg Tempo with control and full intent"
  ],
  "coachingCues": [
    "Sustained threshold pace",
    "Breathing rhythm steady",
    "Hinge depth consistent"
  ],
  "commonMistakes": [
    "Going anaerobic too early",
    "Shortening stroke under fatigue",
    "Grip over-gripping handles"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee",
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "ski-erg-interval"
    }
  ],
  "loadModifiers": [
    "No machine: use run or bike alternative from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "ski-erg-interval"
  ],
  "regressions": [
    "ski-erg-interval"
  ],
  "alternatives": [
    "ski-erg-zone2",
    "tempo-run"
  ],
  "prerequisites": [
    "Ski erg interval standard"
  ]
} as MasterExercise;
