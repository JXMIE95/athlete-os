import type { MasterExercise } from "../../../../types/masterExercise";

export const bandPullApart: MasterExercise = {
  "version": 1,
  "id": "band-pull-apart",
  "slug": "band-pull-apart",
  "name": "Band Pull-Apart",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Robustness",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "tendon_capacity",
  "movementPattern": "mobility",
  "movementIntent": [
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "movementComplexity": 2,
  "skillLevel": 2,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 93,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "shoulders"
  ],
  "secondaryMuscles": [
    "core",
    "calves"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 15,
  "recoveryCost": 13,
  "difficulty": 2,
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
    "develop_capacity",
    "improve_mobility",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=HSoHeSjvIdY",
  "setup": [
    "Slow nasal breathing throughout Band Pull-Apart",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Band Pull-Apart",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Pull to sternum level",
    "Squeeze shoulder blades",
    "Control return"
  ],
  "commonMistakes": [
    "Shrugging",
    "Hyperextending lumbar",
    "Band too heavy"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "scap-push-up"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "single-leg-balance"
  ],
  "regressions": [
    "scap-push-up"
  ],
  "alternatives": [
    "face-pull",
    "wall-slide"
  ],
  "prerequisites": [
    "Scap push-up standard"
  ],
  "assessmentProtocol": [
    "Screen: Scap push-up standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: scap-push-up if form breaks"
  ]
} as MasterExercise;
