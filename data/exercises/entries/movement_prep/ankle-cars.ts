import type { MasterExercise } from "../../../../types/masterExercise";

export const ankleCars: MasterExercise = {
  "version": 1,
  "id": "ankle-cars",
  "slug": "ankle-cars",
  "name": "Ankle CARs",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Ankle",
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
  "transferScore": 92,
  "programming": {
    "repRange": "8-20",
    "setRange": "2-4",
    "tempo": "slow eccentric",
    "rpe": "5-7",
    "rest": "45-90 sec",
    "frequency": "4-6×/week micro-dose"
  },
  "primaryMuscles": [
    "calves"
  ],
  "secondaryMuscles": [
    "core"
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
  "videoUrl": "https://www.youtube.com/watch?v=y01ri_43G50",
  "setup": [
    "Slow nasal breathing throughout Ankle CARs",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "execution": [
    "Slow nasal breathing throughout Ankle CARs",
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens"
  ],
  "coachingCues": [
    "Knee still while foot circles",
    "Both directions smooth",
    "Controlled slow tempo"
  ],
  "commonMistakes": [
    "Moving knee with ankle",
    "Rushing circles",
    "Painful inversion forcing"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "ankle",
      "action": "swap",
      "severity": 4,
      "swapTo": "calf-stretch"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "ankle-mobility-wall"
  ],
  "regressions": [
    "calf-stretch"
  ],
  "alternatives": [
    "end-range-ankle-lift",
    "deep-squat-hold"
  ],
  "prerequisites": [
    "Calf stretch and knee flexion OK"
  ],
  "assessmentProtocol": [
    "Screen: Calf stretch and knee flexion OK",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: calf-stretch if form breaks"
  ]
} as MasterExercise;
