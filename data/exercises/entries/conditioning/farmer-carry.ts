import type { MasterExercise } from "../../../../types/masterExercise";

export const farmerCarry: MasterExercise = {
  "version": 1,
  "id": "farmer-carry",
  "slug": "farmer-carry",
  "name": "Farmer Carry",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Farmer Carry",
  "category": "conditioning",
  "equipment": [
    "dumbbell"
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
  "transferScore": 92,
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
    "lowerBack": "moderate",
    "shoulder": "low"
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
    "Clear 20–40m path for Farmer Carry",
    "Brace before pick-up; tall posture throughout",
    "Match load to grip and trunk capacity"
  ],
  "execution": [
    "Short quick steps; shoulders packed",
    "Breathe behind brace — no breath holding",
    "Walk tall; stop before grip or trunk fails"
  ],
  "coachingCues": [
    "Tall posture shoulders packed",
    "Even strides full foot",
    "Grip firm not death-grip"
  ],
  "commonMistakes": [
    "Shrugging under load",
    "Leaning to one side",
    "Running with weights"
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
      "swapTo": "rack-march"
    }
  ],
  "loadModifiers": [
    "No dumbbells: use bodyweight carry regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "trap-bar-carry"
  ],
  "regressions": [
    "rack-march"
  ],
  "alternatives": [
    "suitcase-carry",
    "circuit-farmer-walk"
  ],
  "prerequisites": [
    "Rack march or grip base"
  ],
  "assessmentProtocol": [
    "Screen: Rack march or grip base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: rack-march if form breaks"
  ]
} as MasterExercise;
