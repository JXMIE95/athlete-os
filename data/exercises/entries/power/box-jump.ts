import type { MasterExercise } from "../../../../types/masterExercise";

export const boxJump: MasterExercise = {
  "version": 1,
  "id": "box-jump",
  "slug": "box-jump",
  "name": "Box Jump",
  "aliases": [],
  "databaseCategory": "power",
  "subcategory": "Plyometrics",
  "category": "power",
  "equipment": [
    "box",
    "bodyweight"
  ],
  "primaryGoal": "power",
  "movementPattern": "jump",
  "movementIntent": [
    "develop_power",
    "improve_skill"
  ],
  "movementComplexity": 3,
  "skillLevel": 3,
  "primaryQuality": "elasticity",
  "secondaryQualities": [
    "power"
  ],
  "transferScore": 87,
  "programming": {
    "repRange": "1-5",
    "setRange": "3-6",
    "tempo": "explosive intent",
    "rpe": "6-8",
    "rest": "2-4 min",
    "frequency": "2-3×/week when fresh"
  },
  "primaryMuscles": [
    "quads",
    "glutes",
    "calves"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "core"
  ],
  "jointStress": {
    "knee": "moderate",
    "ankle": "moderate"
  },
  "mobilityRequirements": [],
  "fatigueCost": 50,
  "recoveryCost": 43,
  "difficulty": 3,
  "blueprints": [
    "performance",
    "hybrid",
    "running",
    "athletic-foundation",
    "strength"
  ],
  "sports": [
    "general",
    "field",
    "court",
    "combat"
  ],
  "missionCompatibility": [
    "develop_power",
    "improve_skill"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=09yR5a4u-6A",
  "setup": [
    "Landing zone clear; stick landings after Box Jump",
    "Approach loaded only when takeoff mechanics are clean",
    "Stop plyo volume when contact time rises"
  ],
  "execution": [
    "Countermovement quick — minimal ground contact",
    "Land soft: hip-knee-ankle absorb",
    "Stick landing 2s before resetting"
  ],
  "coachingCues": [
    "Jump to box not onto knees",
    "Stand tall on box",
    "Step down between reps"
  ],
  "commonMistakes": [
    "Rebounding off box",
    "Box too high",
    "Scraping shins"
  ],
  "breathing": "Brace before output; exhale on effort",
  "contraindications": [
    "knee",
    "ankle"
  ],
  "painModifiers": [
    {
      "area": "knee",
      "action": "swap",
      "severity": 4,
      "swapTo": "countermovement-jump"
    }
  ],
  "loadModifiers": [
    "No box: use squat jump or countermovement jump from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "depth-jump"
  ],
  "regressions": [
    "countermovement-jump"
  ],
  "alternatives": [
    "seated-box-jump",
    "reactive-box-jump"
  ],
  "prerequisites": [
    "Countermovement jump standard"
  ],
  "assessmentProtocol": [
    "Screen: Countermovement jump standard",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: countermovement-jump if form breaks"
  ]
} as MasterExercise;
