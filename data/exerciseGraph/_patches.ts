import type { ExerciseGraphOverride } from "../../types/exerciseGraph";

/**
 * Hand-authored metadata for flagship ATHLETE exercises.
 * Merged on top of methodology-aware enrichment — ATG / FBB / Hunter synthesis.
 */
export const EXERCISE_GRAPH_PATCHES: Record<
  string,
  Partial<ExerciseGraphOverride>
> = {
  // ─── ATG knee / hip capacity ───────────────────────────────────────────
  "atg-split-squat": {
    primaryAthleticQuality: "mobility",
    secondaryAthleticQualities: ["strength", "robustness", "balance"],
    transferScore: 72,
    blueprintCompatibility: [
      "athletic-foundation",
      "return-to-sport",
      "longevity",
      "running",
      "hybrid",
      "strength",
      "performance",
    ],
    painModifiers: [
      { area: "knee", action: "reduce_rom", severity: 2 },
      { area: "knee", action: "swap", severity: 4, swapTo: "split-squat" },
      {
        area: "knee",
        action: "swap",
        severity: 6,
        swapTo: "half-kneeling-hip-flexor",
      },
    ],
    commonErrors: [
      "Back foot turned out — hip loses position",
      "Dropping straight down instead of driving knee over toes",
      "Using heavy load before owning bodyweight end range",
    ],
    coachingCues: [
      "Keep torso upright",
      "Drive front knee forward into tolerated end range",
      "Use pole or band assistance until position is owned",
    ],
    mobilityRequirements: [
      "knee flexion tolerance",
      "hip flexion",
      "ankle dorsiflexion",
      "patellar tendon loading capacity",
    ],
  },
  "loaded-atg-split-squat": {
    transferScore: 70,
    secondaryAthleticQualities: ["strength", "robustness", "mobility"],
    painModifiers: [
      { area: "knee", action: "reduce_load", severity: 3 },
      { area: "knee", action: "swap", severity: 5, swapTo: "atg-split-squat" },
    ],
    commonErrors: [
      "Progressing load faster than ROM quality",
      "Torso collapse under dumbbell",
      "Skipping bodyweight standard before loading",
    ],
  },
  "tibialis-raise": {
    primaryAthleticQuality: "robustness",
    transferScore: 55,
    blueprintCompatibility: [
      "athletic-foundation",
      "return-to-sport",
      "running",
      "longevity",
      "hybrid",
      "performance",
    ],
    commonErrors: [
      "Bouncing reps — no eccentric control",
      "Feet too far from wall — leverage lost",
    ],
    coachingCues: [
      "Back against wall, heels 6–8 inches out",
      "Toes to ceiling — pause at top",
      "Lower under control — shin is the target",
    ],
  },
  "copenhagen-adduction": {
    transferScore: 68,
    secondaryAthleticQualities: ["robustness", "stability", "strength"],
    blueprintCompatibility: [
      "return-to-sport",
      "running",
      "performance",
      "hybrid",
      "athletic-foundation",
    ],
    painModifiers: [
      { area: "hip", action: "swap", severity: 4, swapTo: "copenhagen-plank" },
      { area: "knee", action: "reduce_rom", severity: 3 },
    ],
    commonErrors: [
      "Dropping hips — adductor shear instead of isometric hold",
      "Progressing to dynamic before static standard",
    ],
  },

  // ─── Primary strength — FBB quality + Hunter transfer ───────────────────
  "high-bar-squat": {
    transferScore: 78,
    secondaryAthleticQualities: ["stability", "power", "robustness"],
    blueprintCompatibility: [
      "strength",
      "hypertrophy",
      "hybrid",
      "performance",
      "hyrox",
    ],
    painModifiers: [
      { area: "knee", action: "reduce_rom", severity: 3 },
      { area: "knee", action: "swap", severity: 5, swapTo: "goblet-squat" },
      { area: "lower_back", action: "reduce_load", severity: 4 },
    ],
    commonErrors: [
      "Good morning out of the hole — hips rise before chest",
      "Knees cave on ascent",
      "Unbraced descent — losing intra-abdominal pressure",
    ],
    mobilityRequirements: [
      "ankle dorsiflexion",
      "hip flexion",
      "thoracic extension",
      "wrist extension for rack position",
    ],
  },
  "trap-bar-deadlift": {
    transferScore: 80,
    secondaryAthleticQualities: ["power", "robustness", "stability"],
    blueprintCompatibility: [
      "strength",
      "hybrid",
      "performance",
      "hyrox",
      "athletic-foundation",
      "return-to-sport",
    ],
    painModifiers: [
      { area: "lower_back", action: "prefer", severity: 2 },
      { area: "lower_back", action: "reduce_load", severity: 4 },
      {
        area: "knee",
        action: "swap",
        severity: 5,
        swapTo: "romanian-deadlift",
      },
    ],
    commonErrors: [
      "Squatting the pull — knees too far forward",
      "Jerking off floor — losing hamstring tension",
      "Soft lockout — no glute finish",
    ],
    coachingCues: [
      "Neutral grip, lats on",
      "Push the floor away — stand tall at lockout",
      "Control eccentric — default regression path for back sensitivity",
    ],
  },
  "conventional-deadlift": {
    transferScore: 76,
    secondaryAthleticQualities: ["robustness", "stability"],
    blueprintCompatibility: [
      "strength",
      "hypertrophy",
      "hybrid",
      "performance",
    ],
    painModifiers: [
      {
        area: "lower_back",
        action: "swap",
        severity: 4,
        swapTo: "trap-bar-deadlift",
      },
      { area: "lower_back", action: "reduce_load", severity: 3 },
    ],
    commonErrors: [
      "Bar drifts forward — moment arm increases",
      "Hips shoot up first — stiff-leg pull pattern",
      "No lat engagement — bar swings away from legs",
    ],
  },
  "overhead-press": {
    transferScore: 68,
    secondaryAthleticQualities: ["stability", "coordination"],
    blueprintCompatibility: [
      "strength",
      "hypertrophy",
      "hybrid",
      "performance",
    ],
    painModifiers: [
      {
        area: "shoulder",
        action: "swap",
        severity: 3,
        swapTo: "landmine-press",
      },
      {
        area: "shoulder",
        action: "swap",
        severity: 5,
        swapTo: "half-kneeling-press",
      },
      { area: "lower_back", action: "reduce_load", severity: 4 },
    ],
    commonErrors: [
      "Ribs flare — lumbar hyperextension",
      "Pressing around face instead of stacking joints",
      "Leaning back to finish reps",
    ],
    mobilityRequirements: [
      "shoulder flexion",
      "thoracic extension",
      "wrist extension",
    ],
  },
  "landmine-press": {
    transferScore: 74,
    secondaryAthleticQualities: ["stability", "coordination", "strength"],
    blueprintCompatibility: [
      "strength",
      "hybrid",
      "performance",
      "return-to-sport",
      "athletic-foundation",
      "hypertrophy",
    ],
    painModifiers: [
      { area: "shoulder", action: "prefer", severity: 2 },
      { area: "shoulder", action: "reduce_load", severity: 4 },
    ],
    commonErrors: [
      "Overarching to reach end range",
      "Not using half-kneel to lock down pelvis",
    ],
    coachingCues: [
      "Half-kneel or athletic stance — ribs down",
      "Press on arc — shoulder owns the angle",
      "Default shoulder-friendly push when overhead is irritable",
    ],
  },
  "rear-foot-elevated-split-squat": {
    transferScore: 82,
    secondaryAthleticQualities: ["balance", "stability", "strength"],
    blueprintCompatibility: [
      "strength",
      "hybrid",
      "performance",
      "running",
      "athletic-foundation",
      "hypertrophy",
    ],
    painModifiers: [
      { area: "knee", action: "reduce_rom", severity: 3 },
      { area: "knee", action: "swap", severity: 5, swapTo: "split-squat" },
      { area: "hip", action: "swap", severity: 4, swapTo: "atg-split-squat" },
    ],
    commonErrors: [
      "Pushing off back foot — not a single-leg squat",
      "Torso collapse forward",
      "Rear foot too close — knee travels over toes excessively",
    ],
    coachingCues: [
      "Front foot flat — vertical shin intent",
      "Drive through front leg only",
      "Hunter unilateral staple — transfers to sprint and COD",
    ],
  },
  "pull-up": {
    transferScore: 75,
    secondaryAthleticQualities: ["robustness", "stability", "coordination"],
    painModifiers: [
      {
        area: "shoulder",
        action: "swap",
        severity: 4,
        swapTo: "chest-supported-row",
      },
      { area: "elbow", action: "reduce_load", severity: 4 },
    ],
    commonErrors: [
      "Chin-only reps — incomplete scapular depression",
      "Kipping when prescription calls for strict control",
      "Shrugging at the bottom — no dead hang reset",
    ],
  },

  // ─── Sprint / locomotion — Hunter mechanics ─────────────────────────────
  "acceleration-sprint": {
    primaryAthleticQuality: "acceleration",
    secondaryAthleticQualities: ["power", "speed", "coordination"],
    transferScore: 92,
    blueprintCompatibility: [
      "performance",
      "running",
      "hybrid",
      "athletic-foundation",
    ],
    fatigueCost: 55,
    recoveryCost: 50,
    timeRequirementMinutes: 15,
    painModifiers: [
      { area: "knee", action: "swap", severity: 4, swapTo: "wall-drill" },
      { area: "ankle", action: "swap", severity: 4, swapTo: "a-skip" },
    ],
    commonErrors: [
      "Upright too early — acceleration geometry lost",
      "Insufficient rest — reps become conditioning",
      "Casting heel — slow ground contact",
    ],
    coachingCues: [
      "Low heel recovery in first 10–15m",
      "Push the ground back — project hips",
      "Full walk-back recovery — quality is the dose",
    ],
  },
  "max-velocity-sprint": {
    primaryAthleticQuality: "speed",
    secondaryAthleticQualities: ["elasticity", "coordination", "power"],
    transferScore: 94,
    blueprintCompatibility: ["performance", "running", "hybrid"],
    fatigueCost: 70,
    recoveryCost: 65,
    timeRequirementMinutes: 18,
    commonErrors: [
      "Straining instead of staying relaxed at top speed",
      "Overstriding — braking on contact",
      "Insufficient recovery between reps — hamstring risk rises",
    ],
    coachingCues: [
      "Tall posture — front-side mechanics",
      "Strike under hip, not in front",
      "Stop set when rhythm breaks — never grind speed work",
    ],
  },
  "a-skip": {
    transferScore: 78,
    secondaryAthleticQualities: ["coordination", "acceleration", "skill"],
    blueprintCompatibility: [
      "performance",
      "running",
      "athletic-foundation",
      "hybrid",
      "return-to-sport",
    ],
    commonErrors: [
      "Passive knee lift — no active hip flexion",
      "Leaning forward — posture collapse",
      "Rushing rhythm — sloppy contacts",
    ],
  },
  "wicket-run": {
    transferScore: 86,
    secondaryAthleticQualities: ["speed", "coordination", "skill"],
    commonErrors: [
      "Overstriding to clear wickets",
      "Breaking posture to chase stride length",
    ],
  },

  // ─── Plyometrics — Hunter power, conservative volume ────────────────────
  "depth-jump": {
    transferScore: 88,
    secondaryAthleticQualities: ["elasticity", "power", "deceleration"],
    blueprintCompatibility: ["performance", "hybrid", "running"],
    fatigueCost: 65,
    recoveryCost: 60,
    painModifiers: [
      { area: "knee", action: "swap", severity: 3, swapTo: "box-jump" },
      {
        area: "ankle",
        action: "swap",
        severity: 4,
        swapTo: "countermovement-jump",
      },
    ],
    commonErrors: [
      "Box too high — contact time increases",
      "Volume after reactive quality drops",
      "Landing with stiff knees — ACL-risk pattern",
    ],
    coachingCues: [
      "Minimal ground contact — react, don't pause",
      "Fresh only — stop before contacts slow",
      "Hunter reactive power — not conditioning",
    ],
  },
  "box-jump": {
    transferScore: 80,
    secondaryAthleticQualities: ["elasticity", "coordination", "power"],
    painModifiers: [
      { area: "knee", action: "swap", severity: 4, swapTo: "squat-jump" },
    ],
    commonErrors: [
      "Jumping down repeatedly — eccentric overload accumulates",
      "Knees cave on takeoff or landing",
    ],
    coachingCues: [
      "Land quietly — soft knees, full foot",
      "Step down between reps when fatigued",
    ],
  },
  "lateral-bound": {
    transferScore: 85,
    secondaryAthleticQualities: [
      "change_of_direction",
      "deceleration",
      "balance",
    ],
    commonErrors: [
      "Not sticking landing before next rep",
      "Valgus collapse on catch",
    ],
  },

  // ─── Mobility / robustness standards ────────────────────────────────────
  "worlds-greatest-stretch": {
    transferScore: 62,
    secondaryAthleticQualities: ["mobility", "coordination", "longevity"],
    blueprintCompatibility: [
      "athletic-foundation",
      "longevity",
      "return-to-sport",
      "running",
      "hybrid",
      "strength",
      "performance",
    ],
    commonErrors: [
      "Rushing transitions — missing end ranges",
      "Rotating from lumbar on the reach",
    ],
  },
  "jefferson-curl": {
    transferScore: 58,
    secondaryAthleticQualities: ["mobility", "robustness"],
    painModifiers: [
      { area: "lower_back", action: "reduce_load", severity: 2 },
      {
        area: "lower_back",
        action: "swap",
        severity: 5,
        swapTo: "toe-touch-progression",
      },
    ],
    commonErrors: [
      "Loading heavy before segmental control",
      "Fast drop — no vertebra-by-vertebra intent",
    ],
    coachingCues: [
      "Light load only — tissue capacity, not ego",
      "Round under control — own each segment",
      "ATG posterior chain standard — patient progression",
    ],
  },
  "hip-cars": {
    transferScore: 50,
    secondaryAthleticQualities: ["mobility", "coordination", "robustness"],
    commonErrors: [
      "Compensating with lumbar movement",
      "Speed too fast — no articular control",
    ],
  },

  // ─── Conditioning — FBB sustainable dose ────────────────────────────────
  "assault-bike": {
    transferScore: 58,
    secondaryAthleticQualities: ["work_capacity", "endurance"],
    blueprintCompatibility: [
      "hybrid",
      "fat-loss",
      "hyrox",
      "performance",
      "longevity",
    ],
    fatigueCost: 72,
    recoveryCost: 55,
    commonErrors: [
      "Grip death — shoulders rise, posture lost",
      "Starting too hard — unsustainable pace",
    ],
  },
  "sled-push-conditioning": {
    transferScore: 72,
    secondaryAthleticQualities: ["acceleration", "work_capacity", "strength"],
    blueprintCompatibility: [
      "hybrid",
      "performance",
      "hyrox",
      "running",
      "fat-loss",
    ],
    painModifiers: [
      { area: "knee", action: "reduce_load", severity: 4 },
      { area: "lower_back", action: "reduce_load", severity: 3 },
    ],
    commonErrors: [
      "Hips rise — turning push into good morning",
      "Short choppy steps — no hip extension",
    ],
    coachingCues: [
      "Low torso angle on acceleration pushes",
      "Drive through whole foot — posterior chain",
      "ATG-friendly conditioning — low eccentric soreness",
    ],
  },
  "forward-sled-drag": {
    transferScore: 68,
    secondaryAthleticQualities: ["robustness", "work_capacity", "endurance"],
    commonErrors: [
      "Rounded upper back — not a hinge pattern",
      "Too heavy — becomes a grind instead of locomotion",
    ],
  },

  // ─── Core / carries — athletic midline ──────────────────────────────────
  "farmer-carry": {
    transferScore: 76,
    secondaryAthleticQualities: ["work_capacity", "stability", "strength"],
    blueprintCompatibility: [
      "strength",
      "hybrid",
      "hyrox",
      "performance",
      "athletic-foundation",
      "fat-loss",
    ],
    commonErrors: [
      "Shrugging under load",
      "Leaning — lateral flexion compensation",
      "Rushed steps — posture breaks",
    ],
  },
  "pallof-press": {
    transferScore: 65,
    secondaryAthleticQualities: ["stability", "coordination", "robustness"],
    commonErrors: [
      "Rotating hips instead of resisting",
      "Pressing too fast — no anti-rotation intent",
    ],
  },
};
