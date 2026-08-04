import type { MasterExercise } from "../../../../types/masterExercise";

export const sprintInterval3030: MasterExercise = {
  "version": 1,
  "id": "sprint-interval-30-30",
  "slug": "sprint-interval-30-30",
  "name": "Sprint Interval 30/30",
  "aliases": [],
  "databaseCategory": "conditioning",
  "subcategory": "Intervals",
  "category": "conditioning",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "conditioning",
  "movementPattern": "sprint",
  "movementIntent": [
    "develop_capacity",
    "restore_recovery"
  ],
  "movementComplexity": 4,
  "skillLevel": 4,
  "primaryQuality": "work_capacity",
  "secondaryQualities": [
    "speed",
    "endurance"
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
    "knee": "moderate",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 60,
  "recoveryCost": 45,
  "difficulty": 4,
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
    "court",
    "combat"
  ],
  "missionCompatibility": [
    "develop_capacity",
    "restore_recovery"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=6owoviIEAM0",
  "setup": [
    "Mark distance; spikes or flats per surface for Sprint Interval 30/30",
    "Full walk-back recovery between reps",
    "Film first rep — posture and arm action check"
  ],
  "execution": [
    "Accelerate progressively — no rushed first steps",
    "Stay tall through finish; decelerate under control",
    "Full recovery before next rep"
  ],
  "coachingCues": [
    "30 sec hard 30 sec easy",
    "Same pace each hard rep",
    "Full recovery if programmed"
  ],
  "commonMistakes": [
    "Hard reps fading early",
    "Jogging rest too fast",
    "Skipping warm-up"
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
      "swapTo": "zone2-run"
    }
  ],
  "loadModifiers": [
    "No equipment: use bodyweight regression from graph",
    "Reduce volume 30% when readiness amber",
    "Swap to regression when pain ≥4/10"
  ],
  "progressions": [
    "sprint-interval-20s"
  ],
  "regressions": [
    "zone2-run"
  ],
  "alternatives": [
    "bike-interval",
    "hill-sprint-interval"
  ],
  "prerequisites": [
    "Zone 2 run base"
  ],
  "assessmentProtocol": [
    "Screen: Zone 2 run base",
    "Pass: pain ≤3/10, controlled tempo throughout set",
    "Regress to: zone2-run if form breaks"
  ]
} as MasterExercise;
