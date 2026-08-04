import type { MasterExercise } from "../../../types/masterExercise";
import type { MovementPattern } from "../../../types/movement";

export type CoachingOverride = {
  setup: string[];
  execution: string[];
  assessmentProtocol?: string[];
};

const PATTERN_SETUP: Partial<Record<MovementPattern, (name: string) => string[]>> = {
  squat: (n) => [
    `Set feet shoulder-width; brace before descending into ${n}`,
    "Ribs down, gaze forward; own bottom position",
    "Warm up with bodyweight or goblet before barbell",
  ],
  hinge: (n) => [
    `Hinge at hips — shins vertical for ${n}`,
    "Lats engaged; bar or load close to body",
    "Stop set when lumbar position cannot be maintained",
  ],
  push: (n) => [
    `Set scapula — depressed and slightly retracted for ${n}`,
    "Stack ribs over pelvis; full ROM without flare",
    "Grip width allows vertical forearm at bottom",
  ],
  pull: (n) => [
    `Initiate ${n} from shoulder blades, not arms`,
    "Neutral spine; avoid shrugging at end range",
    "Control eccentric — no dropping from top",
  ],
  locomotion: (n) => [
    `Clear 20–30m for ${n}; full recovery between reps`,
    "Posture tall; arms sync with leg drive",
    "Stop when mechanics degrade — quality over volume",
  ],
  sprint: (n) => [
    `Mark distance; spikes or flats per surface for ${n}`,
    "Full walk-back recovery between reps",
    "Film first rep — posture and arm action check",
  ],
  jump: (n) => [
    `Landing zone clear; stick landings after ${n}`,
    "Approach loaded only when takeoff mechanics are clean",
    "Stop plyo volume when contact time rises",
  ],
  brace: (n) => [
    `Set neutral spine before ${n}`,
    "Breathe into brace — no breath holding through set",
    "Scale time or lever before adding load",
  ],
  carry: (n) => [
    `Clear 20–40m path for ${n}`,
    "Brace before pick-up; tall posture throughout",
    "Match load to grip and trunk capacity",
  ],
  land: (n) => [
    `Landing zone clear for ${n}`,
    "Start from low box or submax height",
    "Stick landing before progressing height",
  ],
  decelerate: (n) => [
    `Mark COD distance for ${n}`,
    "Full recovery between reps (60–90s)",
    "Film plant leg — knee tracks over foot",
  ],
  change_direction: (n) => [
    `Set cones for ${n} — quality over speed early`,
    "Athletic stance; hips low on plant",
    "Decelerate under control after each rep",
  ],
  anti_lateral_flexion: (n) => [
    `Stack shoulders and hips for ${n}`,
    "Elbow under shoulder; breathe steadily",
    "Scale time before adding load or lever",
  ],
  rotate: (n) => [
    `Anchor low for ${n} — rotate through thoracic spine`,
    "Hips stable; force from trunk not arms",
    "Control return — no snapping back",
  ],
  anti_rotate: (n) => [
    `Perpendicular stance to anchor for ${n}`,
    "Press or hold without trunk rotation",
    "Glutes on; ribs down throughout",
  ],
  anti_extension: (n) => [
    `Neutral spine set before ${n}`,
    "Exhale through exertion phase",
    "Stop when lumbar extends or hips sag",
  ],
  lunge: (n) => [
    `Clear space for ${n} — front foot flat`,
    "Torso tall; knee tracks over mid-foot",
    "Control eccentric on every rep",
  ],
  step: (n) => [
    `Box height allows knee-over-toe for ${n}`,
    "Drive through whole foot on step-up",
    "Lower under control — no dropping",
  ],
  throw: (n) => [
    `Clear throw zone for ${n}`,
    "Load hip before release",
    "Stop when power drops",
  ],
  breathe: (n) => [
    `Quiet space for ${n}`,
    "Nasal inhale, relaxed exhale",
    "No breath holding — stay parasympathetic",
  ],
  mobility: (n) => [
    `Slow nasal breathing throughout ${n}`,
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens",
  ],
};

const PATTERN_EXECUTION: Partial<Record<MovementPattern, (name: string) => string[]>> = {
  squat: (n) => [
    "Descend with knees tracking over mid-foot",
    "Drive floor away; hips and chest rise together",
    "Reset brace between reps",
  ],
  hinge: (n) => [
    "Push hips back; feel hamstrings load",
    "Lock out with glutes — not lumbar extension",
    "Control eccentric on every rep",
  ],
  push: (n) => [
    "Press through full ROM without rib flare",
    "Elbows track 30–45° from torso",
    "Stop 1–2 reps before form breakdown",
  ],
  pull: (n) => [
    "Pull elbows to pockets or ribs per variation",
    "Pause briefly at end range",
    "Lower under control",
  ],
  locomotion: (n) => [
    "Maintain conversational pace for zone work",
    "Cadence and posture over speed early",
    "Log RPE — stay in prescribed zone",
  ],
  sprint: (n) => [
    "Accelerate progressively — no rushed first steps",
    "Stay tall through finish; decelerate under control",
    "Full recovery before next rep",
  ],
  jump: (n) => [
    "Countermovement quick — minimal ground contact",
    "Land soft: hip-knee-ankle absorb",
    "Stick landing 2s before resetting",
  ],
  brace: (n) => [
    "Maintain neutral spine entire set",
    "Exhale on exertion; inhale at reset",
    "Stop when hips sag or lumbar extends",
  ],
  mobility: (n) => [
    `Slow nasal breathing throughout ${n}`,
    "Own end range — no bouncing into stretch",
    "Pain ≤3/10; exit if sensation sharpens",
  ],
  carry: (n) => [
    "Short quick steps; shoulders packed",
    "Breathe behind brace — no breath holding",
    "Walk tall; stop before grip or trunk fails",
  ],
  land: (n) => [
    "Land soft — hip, knee, ankle absorb",
    "Stick 2s before resetting",
    "Stop when contact gets loud or stiff",
  ],
  decelerate: (n) => [
    "Plant outside foot — low hip, chest up",
    "Push off inside leg through cut",
    "Decelerate fully after sprint line",
  ],
  change_direction: (n) => [
    "Load inside leg on plant",
    "Explode out of cut — first steps matter",
    "Stay low through transition",
  ],
  anti_lateral_flexion: (n) => [
    "Hold straight line ear to ankle",
    "Breathe steadily — no breath holding",
    "Stop when hips drop or rotate",
  ],
  rotate: (n) => [
    "Rotate through trunk — hips stable",
    "Control return to start",
    "Stop before compensating through lumbar",
  ],
  anti_rotate: (n) => [
    "Resist rotation — trunk stays square",
    "Press or hold with glutes engaged",
    "Stop when trunk shifts or ribs flare",
  ],
  anti_extension: (n) => [
    "Maintain posterior pelvic tilt",
    "Move slowly through range",
    "Stop at first sign of lumbar extension",
  ],
  lunge: (n) => [
    "Descend with control — back knee toward floor",
    "Drive front foot to stand",
    "Reset brace between reps",
  ],
  step: (n) => [
    "Drive through whole foot — no push-off back leg",
    "Stand tall at top — full hip extension",
    "Lower under control",
  ],
  throw: (n) => [
    "Explode from hip — follow through",
    "Reset position between reps",
    "Stop when velocity drops",
  ],
  breathe: (n) => [
    "Inhale 4 counts — hold 4 — exhale 4",
    "Relax jaw and shoulders",
    "Continue 3–5 min or until HR settles",
  ],
};

/** Hand-authored coaching for highest-frequency gold exercises */
export const GOLD_COACHING_OVERRIDES: Record<string, CoachingOverride> = {
  "movement-prep": {
    setup: [
      "5 min total — raise pulse without fatigue",
      "Floor space for hip hinge, squat, and reach patterns",
      "Have dowel or band ready for hinge screen",
    ],
    execution: [
      "Hip hinge dowel: 8 reps — 3 points of contact maintained",
      "Deep squat pry: 6 breaths — heels down, knees out",
      "Open books: 5/side — thoracic rotation only",
      "March in place: 20s — posture tall",
      "Stop if pain exceeds 3/10 in any pattern",
    ],
    assessmentProtocol: [
      "Pass: pain ≤3/10 all patterns, dowel hinge clean",
      "Fail: regress to cat-cow + ankle-cars before loading",
    ],
  },
  "goblet-squat": {
    setup: [
      "KB or DB at chest — elbows inside knees at bottom",
      "Feet shoulder-width, slight toe-out",
      "2–3 warm-up sets before working load",
    ],
    execution: [
      "Descend until elbows touch inside knees",
      "Drive floor away; keep torso upright",
      "3–8 reps @ RPE 7–8; 2–3 min rest",
    ],
    assessmentProtocol: [
      "Screen: 10 pain-free bodyweight squats",
      "Pass: heels down, knees track, no lumbar flexion at bottom",
      "Regress: box-squat or sit-to-stand",
    ],
  },
  "romanian-deadlift": {
    setup: [
      "Barbell or DBs — soft knees, hips high",
      "Feet hip-width; bar over mid-foot",
      "Brace before each rep — lats to pockets",
    ],
    execution: [
      "Push hips back until hamstring stretch",
      "Bar skims thighs; neutral spine throughout",
      "3–6 reps @ RPE 7–8; stop before lumbar rounds",
    ],
    assessmentProtocol: [
      "Prerequisite: hip-hinge-dowel clean × 10",
      "Pass: hamstring stretch felt, spine unchanged at bottom",
      "Regress: hip-hinge-dowel or glute-bridge",
    ],
  },
  "zone2-run": {
    setup: [
      "Flat route or treadmill; HR monitor if available",
      "Target: conversational pace — nasal breathing possible",
      "20–45 min continuous or 2×15 min blocks",
    ],
    execution: [
      "Start 5 min easy — find sustainable rhythm",
      "Stay in zone 2: RPE 5–6, can hold conversation",
      "Cool down 3–5 min walk",
    ],
    assessmentProtocol: [
      "Screen: 10 min walk without pain",
      "Pass: HR stable, no joint pain >3/10",
      "Regress: bike-zone2 or recovery-walk",
    ],
  },
  "505-cod": {
    setup: [
      "Mark 5–0–5 m on court or turf",
      "Full recovery between reps (60–90s)",
      "Timing gates optional — focus on cut quality first",
    ],
    execution: [
      "Sprint to far line; plant outside foot at 5m",
      "Push off inside leg — low hip, chest up",
      "Sprint back through start — decelerate after line",
    ],
    assessmentProtocol: [
      "Prerequisite: pro-agility-shuttle pain-free",
      "Pass: clean plant, no knee valgus, controlled decel",
      "Regress: lateral-shuffle-to-sprint",
    ],
  },
  "pallof-press": {
    setup: [
      "Cable or band at chest height",
      "Athlete perpendicular to anchor — athletic stance",
      "Hold handle at sternum, elbows in",
    ],
    execution: [
      "Press straight out — resist rotation",
      "Hold 2s at extension; return under control",
      "8–12 reps/side @ RPE 6–7",
    ],
    assessmentProtocol: [
      "Screen: dead-bug 10/side without lumbar extension",
      "Pass: zero trunk rotation during press",
      "Regress: dead-bug or side-plank",
    ],
  },
  "hang-clean": {
    setup: [
      "Barbell on platform; hook grip optional",
      "Start position: hip-width, shoulders over bar",
      "Clear front rack space for catch",
    ],
    execution: [
      "First pull: bar to mid-thigh with lats engaged",
      "Triple extension — shrug and pull under",
      "Catch in front rack; stand to complete",
    ],
    assessmentProtocol: [
      "Prerequisite: hang power clean × 3 clean",
      "Pass: catch in full rack, no press-out",
      "Regress: hang power clean or med-ball scoop toss",
    ],
  },
  "nordic-curl": {
    setup: [
      "Anchor feet under pad, partner, or rig",
      "Kneel tall — hips extended, glutes on",
      "Hands ready to catch at bottom",
    ],
    execution: [
      "Lower slowly — maintain straight line knee to shoulder",
      "Catch at limit; push up with hands if needed",
      "3–6 reps @ controlled tempo; 2–3 min rest",
    ],
    assessmentProtocol: [
      "Prerequisite: assisted-nordic-curl × 5",
      "Pass: no hamstring cramp, knee pain ≤3/10",
      "Regress: assisted-nordic-curl or eccentric-calf-raise",
    ],
  },
};

export function buildPatternSetup(master: MasterExercise): string[] {
  const fn = PATTERN_SETUP[master.movementPattern];
  return fn
    ? fn(master.name)
    : [
        `Set up for ${master.name} with stable base and clear space`,
        "Complete 1–2 warm-up sets before working intensity",
        "Confirm pain-free ROM before adding load",
      ];
}

export function buildPatternExecution(master: MasterExercise): string[] {
  const fn = PATTERN_EXECUTION[master.movementPattern];
  return fn
    ? fn(master.name)
    : [`Execute ${master.name} with control; stop before form breakdown`];
}

export function buildDefaultAssessment(master: MasterExercise): string[] {
  const prereq = master.prerequisites[0] ?? "Pain-free ROM";
  const regress = master.regressions[0] ?? master.alternatives[0] ?? "movement-prep";
  return [
    `Screen: ${prereq}`,
    "Pass: pain ≤3/10, controlled tempo throughout set",
    `Regress to: ${regress} if form breaks`,
  ];
}
