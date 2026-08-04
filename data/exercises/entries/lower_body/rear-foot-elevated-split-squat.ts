import type { MasterExercise } from "../../../../types/masterExercise";

export const rearFootElevatedSplitSquat: MasterExercise = {
  "version": 1,
  "id": "rear-foot-elevated-split-squat",
  "slug": "rear-foot-elevated-split-squat",
  "name": "Rear-Foot Elevated Split Squat",
  "aliases": [],
  "databaseCategory": "lower_body",
  "subcategory": "Split Squat",
  "category": "strength",
  "equipment": [
    "barbell"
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
  "transferScore": 89,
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
  "videoUrl": "https://www.youtube.com/watch?v=2C-uNgKwPLE",
  "setup": [
    "Clear space for Rear-Foot Elevated Split Squat — front foot flat",
    "Torso tall; knee tracks over mid-foot",
    "Control eccentric on every rep"
  ],
  "execution": [
    "Descend with control — back knee toward floor",
    "Drive front foot to stand",
    "Reset brace between reps"
  ],
  "coachingCues": [
    "Rear foot on bench low",
    "Front foot flat",
    "Drop straight down"
  ],
  "commonMistakes": [
    "Pushing off back foot",
    "Front knee past toes pain",
    "Pelvis rotating"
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
    "No barbell: use dumbbell or kettlebell alternative from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "bulgarian-split-squat"
  ],
  "regressions": [
    "split-squat"
  ],
  "alternatives": [
    "barbell-split-squat",
    "atg-split-squat"
  ],
  "prerequisites": [
    "Split squat on both legs"
  ],
  "assessmentProtocol": [
    "Screen: Split squat on both legs",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: split-squat if form breaks"
  ]
} as MasterExercise;
