import type { MasterExercise } from "../../../../types/masterExercise";

export const copenhagenPlank: MasterExercise = {
  "version": 1,
  "id": "copenhagen-plank",
  "slug": "copenhagen-plank",
  "name": "Copenhagen Plank",
  "aliases": [],
  "databaseCategory": "core",
  "subcategory": "Anti-Lateral Flexion",
  "category": "accessory",
  "equipment": [
    "bodyweight",
    "box"
  ],
  "primaryGoal": "strength",
  "movementPattern": "anti_lateral_flexion",
  "movementIntent": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "robustness",
  "secondaryQualities": [
    "stability",
    "balance"
  ],
  "transferScore": 78,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "core"
  ],
  "secondaryMuscles": [
    "glutes",
    "shoulders"
  ],
  "jointStress": {
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 35,
  "recoveryCost": 30,
  "difficulty": 3,
  "blueprints": [
    "athletic-foundation",
    "strength",
    "hypertrophy",
    "hybrid",
    "performance",
    "running",
    "hyrox",
    "fat-loss",
    "longevity"
  ],
  "sports": [
    "general",
    "field",
    "court",
    "combat"
  ],
  "missionCompatibility": [
    "develop_lower_force",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=YRRnnZsRs9U",
  "setup": [
    "Stack shoulders and hips for Copenhagen Plank",
    "Elbow under shoulder; breathe steadily",
    "Scale time before adding load or lever"
  ],
  "execution": [
    "Hold straight line ear to ankle",
    "Breathe steadily — no breath holding",
    "Stop when hips drop or rotate"
  ],
  "coachingCues": [
    "Top leg on bench",
    "Hips level and lifted",
    "Adductor drives hold"
  ],
  "commonMistakes": [
    "Hips dropping below neutral",
    "Top hip rolling back",
    "Holding breath"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "shoulder",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "shoulder",
      "action": "swap",
      "severity": 4,
      "swapTo": "side-plank-hip-lift"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "oblique-squeeze"
  ],
  "regressions": [
    "side-plank-hip-lift"
  ],
  "alternatives": [
    "copenhagen-adduction",
    "side-plank"
  ],
  "prerequisites": [
    "Side plank hip lift standard"
  ],
  "assessmentProtocol": [
    "Screen: Side plank hip lift standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: side-plank-hip-lift if form breaks"
  ]
} as MasterExercise;
