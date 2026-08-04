import type { MasterExercise } from "../../../../types/masterExercise";

export const movementPrep: MasterExercise = {
  "version": 1,
  "id": "movement-prep",
  "slug": "movement-prep",
  "name": "General Movement Prep",
  "aliases": [],
  "databaseCategory": "movement_prep",
  "subcategory": "Mobility",
  "category": "warmup",
  "equipment": [
    "bodyweight"
  ],
  "primaryGoal": "mobility",
  "movementPattern": "locomotion",
  "movementIntent": [
    "develop_lower_force",
    "develop_upper_force",
    "develop_power",
    "develop_capacity",
    "improve_mobility"
  ],
  "movementComplexity": 1,
  "skillLevel": 1,
  "primaryQuality": "mobility",
  "secondaryQualities": [
    "speed",
    "coordination"
  ],
  "transferScore": 95,
  "programming": {
    "repRange": "5-12",
    "setRange": "2-4",
    "tempo": "slow owned ROM",
    "rpe": "4-6",
    "rest": "30-60 sec",
    "frequency": "daily or pre-session"
  },
  "primaryMuscles": [
    "hip_flexors",
    "calves"
  ],
  "secondaryMuscles": [
    "core",
    "glutes"
  ],
  "jointStress": {
    "hip": "low",
    "knee": "low",
    "ankle": "low"
  },
  "mobilityRequirements": [],
  "fatigueCost": 10,
  "recoveryCost": 5,
  "difficulty": 1,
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
    "develop_lower_force",
    "develop_upper_force",
    "develop_power",
    "develop_capacity",
    "improve_mobility"
  ],
  "coachingTier": "gold",
  "videoUrl": "https://www.youtube.com/watch?v=Vb4Pn-zsFGc",
  "setup": [
    "5 min total — raise pulse without fatigue",
    "Floor space for hip hinge, squat, and reach patterns",
    "Have dowel or band ready for hinge screen"
  ],
  "execution": [
    "Hip hinge dowel: 8 reps — 3 points of contact maintained",
    "Deep squat pry: 6 breaths — heels down, knees out",
    "Open books: 5/side — thoracic rotation only",
    "March in place: 20s — posture tall",
    "Stop if pain exceeds 3/10 in any pattern"
  ],
  "coachingCues": [
    "March, skip, and flow",
    "Build heat gradually",
    "Stay smooth and controlled"
  ],
  "commonMistakes": [
    "Overstriding",
    "Tension in upper body at speed",
    "Poor recovery between reps"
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
      "swapTo": "march-skip"
    }
  ],
  "loadModifiers": [
    "Reduce load 10-20% when readiness amber",
    "Swap regression when pain ≥4"
  ],
  "progressions": [
    "a-skip",
    "b-skip"
  ],
  "regressions": [
    "march-skip",
    "wall-drill"
  ],
  "alternatives": [
    "a-skip",
    "march-skip"
  ],
  "prerequisites": [
    "Pain-free ROM",
    "Pattern awareness"
  ],
  "assessmentProtocol": [
    "Pass: pain ≤3/10 all patterns, dowel hinge clean",
    "Fail: regress to cat-cow + ankle-cars before loading"
  ]
} as MasterExercise;
