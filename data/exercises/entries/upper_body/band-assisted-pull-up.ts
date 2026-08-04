import type { MasterExercise } from "../../../../types/masterExercise";

export const bandAssistedPullUp: MasterExercise = {
  "version": 1,
  "id": "band-assisted-pull-up",
  "slug": "band-assisted-pull-up",
  "name": "Band-Assisted Pull-Up",
  "aliases": [],
  "databaseCategory": "upper_body",
  "subcategory": "Pull",
  "category": "strength",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "strength",
  "movementPattern": "pull",
  "movementIntent": [
    "develop_upper_force",
    "build_muscle"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "strength",
  "secondaryQualities": [
    "robustness",
    "stability"
  ],
  "transferScore": 76,
  "programming": {
    "repRange": "3-8",
    "setRange": "3-5",
    "tempo": "controlled eccentric",
    "rpe": "7-9",
    "rest": "2-3 min",
    "frequency": "2-3×/week per pattern"
  },
  "primaryMuscles": [
    "back",
    "biceps"
  ],
  "secondaryMuscles": [
    "shoulders"
  ],
  "jointStress": {
    "shoulder": "moderate",
    "lowerBack": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 30,
  "recoveryCost": 26,
  "difficulty": 1,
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
    "develop_upper_force",
    "build_muscle"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=CAwf7n6Luuc",
  "setup": [
    "Initiate Band-Assisted Pull-Up from shoulder blades, not arms",
    "Neutral spine; avoid shrugging at end range",
    "Control eccentric — no dropping from top"
  ],
  "execution": [
    "Pull elbows to pockets or ribs per variation",
    "Pause briefly at end range",
    "Lower under control"
  ],
  "coachingCues": [
    "Band secure foot or knee",
    "Same pull path",
    "Full ROM"
  ],
  "commonMistakes": [
    "Kipping with band",
    "Chin only partial",
    "Band too heavy"
  ],
  "breathing": "Brace before rep; exhale through sticking point",
  "contraindications": [
    "knee",
    "lower_back"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "inverted-row"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce load 10–15% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "pull-up"
  ],
  "regressions": [
    "inverted-row"
  ],
  "alternatives": [
    "scap-pull-up",
    "lat-pulldown"
  ],
  "prerequisites": [
    "Scap pull-up standard"
  ],
  "assessmentProtocol": [
    "Screen: Scap pull-up standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: inverted-row if form breaks"
  ]
} as MasterExercise;
