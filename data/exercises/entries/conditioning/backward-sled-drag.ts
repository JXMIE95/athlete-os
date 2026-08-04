import type { MasterExercise } from "../../../../types/masterExercise";

export const backwardSledDrag: MasterExercise = {
  "version": 1,
  "id": "backward-sled-drag",
  "slug": "backward-sled-drag",
  "name": "Backward Sled Drag",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Sled",
  "category": "conditioning",
  "equipment": [
    "sled"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "carry",
  "movementIntent": [
    "develop_capacity",
    "restore_recovery"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "work_capacity",
    "stability"
  ],
  "transferScore": 81,
  "programming": {
    "repRange": "time or distance",
    "setRange": "1-6 intervals",
    "tempo": "sustainable pace",
    "rpe": "6-8",
    "rest": "1:1 work:rest",
    "frequency": "3-5×/week"
  },
  "primaryMuscles": [
    "core",
    "shoulders"
  ],
  "secondaryMuscles": [
    "glutes",
    "back"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "moderate"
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
    "hyrox"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=yklSQG1_Ovc",
  "setup": [
    "Clear 20–40m path for Backward Sled Drag",
    "Brace before pick-up; tall posture throughout",
    "Match load to grip and trunk capacity"
  ],
  "execution": [
    "Short quick steps; shoulders packed",
    "Breathe behind brace — no breath holding",
    "Walk tall; stop before grip or trunk fails"
  ],
  "coachingCues": [
    "Walk backward chest tall",
    "Push through whole foot",
    "Keep straps taut"
  ],
  "commonMistakes": [
    "Looking down losing posture",
    "Short choppy steps only",
    "Letting sled overrun you"
  ],
  "breathing": "Exhale through sticking point; inhale at reset",
  "contraindications": [
    "lower_back",
    "shoulder"
  ],
  "painModifiers": [
    {
      "area": "lower_back",
      "action": "swap",
      "severity": 4,
      "swapTo": "sled-march"
    }
  ],
  "loadModifiers": [
    "No sled: use farmer carry or ruck march from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "forward-sled-drag"
  ],
  "regressions": [
    "sled-march"
  ],
  "alternatives": [
    "sled-march",
    "prowler-push"
  ],
  "prerequisites": [
    "Sled march standard"
  ],
  "assessmentProtocol": [
    "Screen: Sled march standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: sled-march if form breaks"
  ]
} as MasterExercise;
