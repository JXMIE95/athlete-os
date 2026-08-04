import type { MasterExercise } from "../../../../types/masterExercise";

export const walkingLunge: MasterExercise = {
  "version": 1,
  "id": "walking-lunge",
  "slug": "walking-lunge",
  "name": "Walking Lunge",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Lunge",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "lunge",
  "movementIntent": [
    "develop_lower_force",
    "build_muscle"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "strength",
  "secondaryQualities": [],
  "transferScore": 85,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "quads",
    "glutes"
  ],
  "secondaryMuscles": [
    "hamstrings"
  ],
  "jointStress": {
    "knee": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 55,
  "recoveryCost": 47,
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
    "general"
  ],
  "missionCompatibility": [
    "develop_lower_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=wrwwXE_x-pQ",
  "setup": [
    "Clear space for Walking Lunge — front foot flat",
    "Torso tall; knee tracks over mid-foot",
    "Control eccentric on every rep"
  ],
  "execution": [
    "Descend with control — back knee toward floor",
    "Drive front foot to stand",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Long stride",
    "Back knee soft tap",
    "Torso tall"
  ],
  "commonMistakes": [
    "Short choppy steps",
    "Front knee valgus",
    "Torso wobble"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "split-squat"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "barbell-walking-lunge"
  ],
  "regressions": [
    "split-squat"
  ],
  "alternatives": [
    "reverse-lunge",
    "step-back-lunge"
  ],
  "prerequisites": [
    "Split squat balance"
  ],
  "assessmentProtocol": [
    "Screen: Split squat balance",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: split-squat if form breaks"
  ]
} as MasterExercise;
