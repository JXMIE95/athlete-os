import type { MasterExercise } from "../../../../types/masterExercise";

export const skiErgZone2: MasterExercise = {
  "version": 1,
  "id": "ski-erg-zone2",
  "slug": "ski-erg-zone2",
  "name": "Ski Erg Zone 2",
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
  "videoUrl": "https://www.youtube.com/watch?v=GZbfZ033f74",
  "setup": [
    "Set up for Ski Erg Zone 2 with stable base"
  ],
  "execution": [
    "Execute Ski Erg Zone 2 with control and full intent"
  ],
  "coachingCues": [
    "Hinge and extend rhythmically",
    "Arms finish at pockets",
    "Steady damper setting"
  ],
  "commonMistakes": [
    "Arms-only pulling",
    "Overextending lumbar",
    "Standing too upright"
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
      "swapTo": "rower-zone2"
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
    "rower-zone2"
  ],
  "alternatives": [
    "bike-zone2",
    "ski-erg-tempo"
  ],
  "prerequisites": [
    "Rower or bike zone 2 base"
  ]
} as MasterExercise;
