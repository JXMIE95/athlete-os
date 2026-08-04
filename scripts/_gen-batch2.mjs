/**

 * Generates scripts/batch2-strength-catalog.ts (150 exercises).

 * Run: node scripts/_gen-batch2.mjs

 */

import fs from "fs";

import path from "path";

import { fileURLToPath } from "url";



const __dirname = path.dirname(fileURLToPath(import.meta.url));

const OUT = path.join(__dirname, "batch2-strength-catalog.ts");



const SAFE_ANCHORS = new Set([

  "sit-to-stand",

  "box-squat",

  "goblet-squat",

  "hip-hinge-dowel",

  "glute-bridge",

  "movement-prep",

  "push-up",

  "inverted-row",

  "scap-push-up",

  "band-pull-apart",

  "face-pull",

  "chin-tuck",

]);



const UPPER_SUBS = new Set(["Push", "Pull", "Grip", "Shoulders", "Rotator Cuff", "Neck"]);



const PATTERN_BY_SUB = {

  Squat: "squat",

  "Front Squat": "squat",

  "Back Squat": "squat",

  Goblet: "squat",

  "Split Squat": "lunge",

  "ATG Split Squat": "squat",

  Lunge: "lunge",

  "Step Up": "step",

  "Single Leg": "squat",

  "Glute Bridge": "hinge",

  "Hip Thrust": "hinge",

  Deadlift: "hinge",

  "Trap Bar": "hinge",

  "Romanian Deadlift": "hinge",

  "Good Morning": "hinge",

  Nordic: "hinge",

  Push: "push",

  Pull: "pull",

  Grip: "carry",

  Shoulders: "push",

  "Rotator Cuff": "rotate",

  Neck: "rotate",

};



/** @type {Array<{sub:string, exercises:Array<[string,string,string,string,string[],string,string[],string[]]>}>} */

const SECTIONS = [

  {

    sub: "Squat",

    exercises: [

      ["sit-to-stand", "Sit to Stand", "box-squat", "movement-prep", ["bodyweight-squat", "goblet-squat"], "Pain-free knee flexion", ["Feet shoulder width", "Nose over toes on descent", "Drive through whole foot"], ["Collapsing inward knees", "Using arms to yank up", "Dropping plop onto chair"]],

      ["box-squat", "Box Squat", "bodyweight-squat", "sit-to-stand", ["goblet-squat", "hack-squat"], "Sit-to-stand standard", ["Reach hips back to box", "Light touch pause", "Keep chest proud"], ["Plopping onto box", "Knees caving", "Leaning too far forward"]],

      ["bodyweight-squat", "Bodyweight Squat", "goblet-squat", "box-squat", ["deep-squat-hold", "tempo-goblet-squat"], "Box squat control", ["Brace before descent", "Knees track toes", "Full foot pressure"], ["Heels rising", "Butt wink at depth", "Rushing reps"]],

      ["deep-squat-hold", "Deep Squat Hold", "bodyweight-squat", "goblet-squat", ["atg-split-squat", "cossack-squat"], "Bodyweight squat depth", ["Heels down if possible", "Elbows push knees out", "Breathe in bottom"], ["Losing neutral spine", "Passive hang on joints", "Forcing painful depth"]],

      ["hack-squat", "Hack Squat", "goblet-squat", "bodyweight-squat", ["high-bar-squat", "front-squat"], "Machine or bar familiarity", ["Feet slightly forward on platform", "Back flat on pad", "Control eccentric"], ["Knees diving past toes aggressively", "Locking knees at top", "Short partial reps"]],

    ],

  },

  {

    sub: "Front Squat",

    exercises: [

      ["goblet-squat", "Goblet Squat", "front-squat", "bodyweight-squat", ["heel-elevated-goblet-squat", "tempo-goblet-squat"], "Bodyweight squat standard", ["Elbows inside knees", "Vertical torso", "Bell close to chest"], ["Elbows dropping", "Rounding upper back", "Knees valgus"]],

      ["front-squat", "Front Squat", "cross-arm-front-squat", "goblet-squat", ["zercher-squat", "high-bar-squat"], "Goblet squat and rack comfort", ["Elbows high rack position", "Full foot grip", "Drive up with legs"], ["Bar rolling off shoulders", "Torso pitching forward", "Wrist pain from poor rack"]],

      ["cross-arm-front-squat", "Cross-Arm Front Squat", "front-squat", "goblet-squat", ["tempo-front-squat", "zercher-squat"], "Front rack mobility limited", ["Cross arms secure bar", "Stay upright", "Same depth as front squat"], ["Bar sliding forward", "Elbows dropping", "Cutting depth"]],

      ["tempo-front-squat", "Tempo Front Squat", "paused-front-squat", "front-squat", ["front-squat", "goblet-squat"], "Front squat technique", ["3-4 sec lowering", "No bounce at bottom", "Explode up"], ["Speeding up eccentric", "Losing rack on slow reps", "Forward lean"]],

      ["paused-front-squat", "Paused Front Squat", "tempo-front-squat", "front-squat", ["front-squat", "pin-squat"], "Tempo front squat", ["2 sec pause at bottom", "Stay braced in pause", "Drive without rocking"], ["Relaxing in hole", "Butt wink in pause", "Bar rolling forward"]],

      ["zercher-squat", "Zercher Squat", "front-squat", "cross-arm-front-squat", ["front-squat", "goblet-squat"], "Front-loaded squat experience", ["Bar in elbow crooks", "Wide stance option", "Torso upright"], ["Bar slipping down arms", "Biceps overloading", "Excessive forward lean"]],

    ],

  },

  {

    sub: "Back Squat",

    exercises: [

      ["high-bar-squat", "High-Bar Back Squat", "low-bar-squat", "front-squat", ["safety-bar-squat", "paused-squat"], "Goblet or front squat base", ["Bar high on traps", "Torso relatively upright", "Break at hips and knees"], ["Good morning squat", "Knees caving", "Heels rising"]],

      ["low-bar-squat", "Low-Bar Back Squat", "high-bar-squat", "goblet-squat", ["wide-stance-squat", "tempo-back-squat"], "High-bar squat proficiency", ["Bar lower on rear delts", "Hip hinge on descent", "Knees out"], ["Bar rolling up neck", "Excessive forward lean", "Losing upper back"]],

      ["paused-squat", "Paused Back Squat", "tempo-back-squat", "high-bar-squat", ["pin-squat", "anderson-squat"], "Back squat control", ["Pause 2 sec at bottom", "Stay tight in hole", "Drive evenly"], ["Softening in pause", "Rocking forward", "Bouncing out"]],

      ["tempo-back-squat", "Tempo Back Squat", "paused-squat", "high-bar-squat", ["low-bar-squat", "goblet-squat"], "Back squat standard", ["Controlled 3 sec down", "No dive bombing", "Maintain brace"], ["Eccentric collapse", "Losing position mid-rep", "Cutting depth"]],

      ["anderson-squat", "Anderson Squat", "pin-squat", "paused-squat", ["high-bar-squat", "conventional-deadlift"], "Paused squat from pins", ["Start from dead stop at bottom", "No stretch reflex", "Vertical drive"], ["Hips shooting up first", "Bar drifting forward", "Partial range only"]],

      ["pin-squat", "Pin Squat", "anderson-squat", "paused-squat", ["high-bar-squat", "block-pull"], "Paused squat standard", ["Set pins at weak point", "Touch and drive", "Same bar path each rep"], ["Crashing into pins", "Pins too high", "Losing brace on contact"]],

      ["wide-stance-squat", "Wide Stance Squat", "sumo-deadlift", "low-bar-squat", ["high-bar-squat", "kettlebell-sumo-squat"], "Low-bar or high-bar base", ["Toes out moderately", "Push knees out", "Hips back and down"], ["Toes too far out", "Knees collapsing", "Good morning out of hole"]],

      ["overhead-squat", "Overhead Squat", "snatch-grip-deadlift", "front-squat", ["high-bar-squat", "safety-bar-squat"], "Shoulder mobility and front squat", ["Lockout overhead before squat", "Bar over mid-foot", "Active shoulders"], ["Bar drifting forward", "Ribs flaring", "Heels rising"]],

      ["safety-bar-squat", "Safety Bar Squat", "high-bar-squat", "front-squat", ["overhead-squat", "good-morning"], "Back or front squat base", ["Hands on handles light", "Let bar sit on upper back", "Stay upright"], ["Fighting the camber", "Neck cranking", "Excessive forward lean"]],

    ],

  },

  {

    sub: "Goblet",

    exercises: [

      ["heel-elevated-goblet-squat", "Heel-Elevated Goblet Squat", "goblet-squat", "bodyweight-squat", ["tempo-goblet-squat", "cyclist-squat"], "Goblet squat standard", ["Small heel wedge", "Upright torso", "Knees track over toes"], ["Wedge too high", "Rocking onto toes", "Losing brace"]],

      ["tempo-goblet-squat", "Tempo Goblet Squat", "goblet-pause-squat", "goblet-squat", ["heel-elevated-goblet-squat", "front-squat"], "Goblet squat control", ["Slow 3 sec descent", "Pause briefly at bottom", "Smooth ascent"], ["Using bounce", "Elbows drop on slow reps", "Bell drifting away"]],

      ["kettlebell-sumo-squat", "Kettlebell Sumo Squat", "goblet-squat", "dumbbell-squat", ["wide-stance-squat", "sumo-deadlift"], "Wide stance tolerance", ["Wide foot angle", "Bell hangs between legs", "Chest up"], ["Knees caving", "Rounding low back", "Too narrow stance"]],

      ["dumbbell-squat", "Dumbbell Squat", "goblet-squat", "bodyweight-squat", ["kettlebell-sumo-squat", "split-squat"], "Goblet or bodyweight base", ["DBs at shoulders or sides", "Even foot pressure", "Full depth if mobile"], ["DBs swinging", "Torso folding", "Heels lifting"]],

      ["goblet-pause-squat", "Goblet Pause Squat", "tempo-goblet-squat", "goblet-squat", ["paused-front-squat", "box-squat"], "Tempo goblet standard", ["2 sec pause at bottom", "Elbows push knees", "Drive up without shift"], ["Relaxing in pause", "Forward lean in hole", "Cutting depth"]],

    ],

  },

  {

    sub: "Split Squat",

    exercises: [

      ["split-squat", "Split Squat", "dumbbell-split-squat", "bodyweight-squat", ["reverse-lunge", "bulgarian-split-squat"], "Static lunge balance", ["Front knee over mid-foot", "Back knee soft", "Torso tall"], ["Front knee valgus", "Short stride", "Pushing off back leg"]],

      ["dumbbell-split-squat", "Dumbbell Split Squat", "barbell-split-squat", "split-squat", ["rear-foot-elevated-split-squat", "walking-lunge"], "Split squat standard", ["DBs at sides", "Vertical shin on front leg", "Control descent"], ["Torso lean", "Back leg doing work", "Knee diving inward"]],

      ["barbell-split-squat", "Barbell Split Squat", "rear-foot-elevated-split-squat", "dumbbell-split-squat", ["bulgarian-split-squat", "front-rack-lunge"], "DB split squat standard", ["Bar balanced on back", "Narrow base", "Same depth both legs"], ["Bar tipping", "Overstriding", "Rushing reps"]],

      ["rear-foot-elevated-split-squat", "Rear-Foot Elevated Split Squat", "bulgarian-split-squat", "split-squat", ["barbell-split-squat", "atg-split-squat"], "Split squat on both legs", ["Rear foot on bench low", "Front foot flat", "Drop straight down"], ["Pushing off back foot", "Front knee past toes pain", "Pelvis rotating"]],

      ["front-foot-elevated-split-squat", "Front-Foot Elevated Split Squat", "split-squat", "dumbbell-split-squat", ["deficit-lunge", "step-up"], "Split squat control", ["Small front plate", "More knee travel", "Stay upright"], ["Excessive elevation", "Heel lifting", "Losing balance"]],

      ["smith-machine-split-squat", "Smith Machine Split Squat", "barbell-split-squat", "split-squat", ["rear-foot-elevated-split-squat", "hack-squat"], "Split squat pattern", ["Foot position set before unrack", "Vertical bar path", "Control lockout"], ["Feet too narrow", "Twisting hips on path", "Bouncing bottom"]],

      ["bulgarian-split-squat", "Bulgarian Split Squat", "rear-foot-elevated-split-squat", "dumbbell-split-squat", ["atg-split-squat", "single-leg-rdl"], "RFESS standard", ["Torso slight forward OK", "Front heel down", "Full ROM each side"], ["Back leg driving", "Knee valgus", "Cutting range short"]],

    ],

  },

  {

    sub: "ATG Split Squat",

    exercises: [

      ["atg-split-squat", "ATG Split Squat", "loaded-atg-split-squat", "split-squat", ["cyclist-squat", "deep-squat-hold"], "Split squat mobility", ["Heel down on front leg", "Knee forward over toes", "Upright chest"], ["Heel lifting", "Back leg pushing", "Lumbar rounding"]],

      ["loaded-atg-split-squat", "Loaded ATG Split Squat", "atg-split-squat", "bulgarian-split-squat", ["cyclist-squat", "goblet-squat"], "ATG split squat bodyweight", ["Light load only", "Same depth both sides", "Slow eccentric"], ["Loading before pattern", "Knee pain ignored", "Torso collapse"]],

      ["cyclist-squat", "Cyclist Squat", "atg-split-squat", "heel-elevated-goblet-squat", ["loaded-atg-split-squat", "front-squat"], "Heel elevation tolerance", ["Heels elevated narrow", "Upright torso", "Full knee flexion"], ["Heels too high", "Losing balance back", "Good morning out"]],

      ["prone-split-squat", "Prone Split Squat", "atg-split-squat", "split-squat", ["cossack-squat", "deep-squat-hold"], "Hip flexor length", ["Back leg extended long", "Front shin vertical", "Hold end range"], ["Arching lumbar", "Front heel up", "Forcing painful knee travel"]],

      ["cossack-squat", "Cossack Squat", "lateral-lunge", "deep-squat-hold", ["atg-split-squat", "frog-pump"], "Hip and ankle mobility", ["Heel down on bending leg", "Straight leg toes up", "Shift weight slowly"], ["Heel lifting on bent side", "Rounding spine", "Dropping fast into pain"]],

    ],

  },

  {

    sub: "Lunge",

    exercises: [

      ["walking-lunge", "Walking Lunge", "barbell-walking-lunge", "split-squat", ["reverse-lunge", "step-back-lunge"], "Split squat balance", ["Long stride", "Back knee soft tap", "Torso tall"], ["Short choppy steps", "Front knee valgus", "Torso wobble"]],

      ["reverse-lunge", "Reverse Lunge", "walking-lunge", "split-squat", ["step-back-lunge", "deficit-lunge"], "Forward lunge optional", ["Step back under hips", "Front shin more vertical", "Push floor away"], ["Step too short", "Leaning forward", "Front knee collapse"]],

      ["barbell-walking-lunge", "Barbell Walking Lunge", "front-rack-lunge", "walking-lunge", ["reverse-lunge", "bulgarian-split-squat"], "DB walking lunge standard", ["Bar secure on back", "Same stride each rep", "Eyes forward"], ["Bar imbalance", "Knees crashing inward", "Rushing steps"]],

      ["lateral-lunge", "Lateral Lunge", "cossack-squat", "split-squat", ["deficit-lunge", "front-rack-lunge"], "Hip adductor mobility", ["Sit hips back on stepping leg", "Trail leg straight", "Chest up"], ["Knee caving in", "Toes turning in", "Rounding back"]],

      ["deficit-lunge", "Deficit Lunge", "reverse-lunge", "walking-lunge", ["front-foot-elevated-split-squat", "step-up"], "Reverse lunge standard", ["Front foot on low plate", "Extra hip flexion", "Control knee travel"], ["Plate too high", "Heel lifting", "Dropping into knee"]],

      ["step-back-lunge", "Step-Back Lunge", "reverse-lunge", "split-squat", ["walking-lunge", "lateral-lunge"], "Static split base", ["Small step back", "Front foot planted", "Vertical torso"], ["Overstriding back", "Rotating pelvis", "Using momentum"]],

      ["front-rack-lunge", "Front-Rack Lunge", "barbell-walking-lunge", "reverse-lunge", ["front-squat", "walking-lunge"], "Front squat and lunge base", ["Elbows up in rack", "Same lunge mechanics", "Brace before step"], ["Bar rolling forward", "Torso pitching", "Elbows dropping"]],

    ],

  },

  {

    sub: "Step Up",

    exercises: [

      ["step-up", "Step-Up", "weighted-step-up", "split-squat", ["high-box-step-up", "lateral-step-up"], "Single-leg balance", ["Drive through whole front foot", "Minimal push from back leg", "Control down"], ["Pushing off back leg", "Knee valgus", "Heel lifting on box"]],

      ["lateral-step-up", "Lateral Step-Up", "step-up", "lateral-lunge", ["low-box-step-up", "single-leg-box-squat"], "Step-up standard", ["Side onto box", "Knee tracks over foot", "Stand tall at top"], ["Rotating hips forward", "Using inside leg to cheat", "Box too high"]],

      ["weighted-step-up", "Weighted Step-Up", "high-box-step-up", "step-up", ["bulgarian-split-squat", "single-leg-press"], "Bodyweight step-up", ["Load at sides or goblet", "Same leg drives", "Slow eccentric down"], ["Loading before pattern", "Jerking with back leg", "Truncated ROM"]],

      ["high-box-step-up", "High Box Step-Up", "weighted-step-up", "step-up", ["pistol-squat", "rear-foot-elevated-split-squat"], "Mid-height box step-up", ["Higher box controlled", "Full hip extension top", "No jump down"], ["Box too high early", "Landing hard", "Torso fold"]],

      ["low-box-step-up", "Low Box Step-Up", "step-up", "sit-to-stand", ["lateral-step-up", "box-squat"], "Pain-free knee flexion", ["Low box regression", "Focus on front leg drive", "Tap back foot only"], ["Using back leg spring", "Rushing reps", "Knee diving inward"]],

    ],

  },

  {

    sub: "Single Leg",

    exercises: [

      ["pistol-squat", "Pistol Squat", "single-leg-box-squat", "skater-squat", ["shrimp-squat", "atg-split-squat"], "Single-leg strength base", ["Counterbalance arms", "Heel down", "Control descent"], ["Heel lifting", "Knee valgus", "Collapsing at bottom"]],

      ["single-leg-press", "Single-Leg Press", "pistol-squat", "split-squat", ["weighted-step-up", "b-stance-squat"], "Bilateral leg press base", ["Foot centered on platform", "Full ROM without pelvis tilt", "Press through heel"], ["Pelvis rotating", "Locking knee hard", "Partial reps only"]],

      ["single-leg-box-squat", "Single-Leg Box Squat", "pistol-squat", "step-up", ["skater-squat", "low-box-step-up"], "Split squat strength", ["Sit to box behind", "Front knee tracks", "Minimal hand assist"], ["Plopping onto box", "Knee cave", "Using hands to pull up"]],

      ["skater-squat", "Skater Squat", "pistol-squat", "reverse-lunge", ["shrimp-squat", "single-leg-box-squat"], "Rear foot tucked balance", ["Reach back knee down", "Torso slight lean", "Front heel planted"], ["Back foot touching floor", "Torso folding", "Knee pain from depth"]],

      ["shrimp-squat", "Shrimp Squat", "pistol-squat", "skater-squat", ["atg-split-squat", "cyclist-squat"], "Quad mobility and balance", ["Grab rear foot", "Upright torso", "Slow eccentric"], ["Pulling on knee", "Heel lifting", "Falling out of bottom"]],

      ["b-stance-squat", "B-Stance Squat", "split-squat", "goblet-squat", ["b-stance-rdl", "single-leg-rdl"], "Bilateral squat base", ["Minor back foot assist", "Load on front leg", "Same depth both sides"], ["Back leg taking load", "Stance too narrow", "Rotating hips"]],

    ],

  },

  {

    sub: "Glute Bridge",

    exercises: [

      ["glute-bridge", "Glute Bridge", "single-leg-glute-bridge", "hip-hinge-dowel", ["barbell-hip-thrust", "frog-pump"], "Supine hip extension", ["Ribs down", "Drive through heels", "Pause squeeze at top"], ["Hyperextending lumbar", "Pushing through toes", "No top pause"]],

      ["single-leg-glute-bridge", "Single-Leg Glute Bridge", "barbell-hip-thrust", "glute-bridge", ["single-leg-hip-thrust", "single-leg-rdl"], "Bilateral bridge standard", ["Level hips", "Hamstring not cramping", "Full extension"], ["Hips dropping", "Arching back", "Rushing reps"]],

      ["frog-pump", "Frog Pump", "glute-bridge", "hip-hinge-dowel", ["banded-hip-thrust", "single-leg-glute-bridge"], "Bridge pattern awareness", ["Soles together knees out", "Small ROM high reps", "Squeeze glutes"], ["Using lumbar extension", "Feet too far from hips", "Momentum bouncing"]],

    ],

  },

  {

    sub: "Hip Thrust",

    exercises: [

      ["barbell-hip-thrust", "Barbell Hip Thrust", "single-leg-hip-thrust", "glute-bridge", ["hip-thrust-machine", "dumbbell-hip-thrust"], "Glute bridge standard", ["Upper back on bench", "Chin tucked", "Full lockout hips"], ["Hyperextending at top", "Feet too far forward", "Neck cranking back"]],

      ["single-leg-hip-thrust", "Single-Leg Hip Thrust", "barbell-hip-thrust", "single-leg-glute-bridge", ["banded-hip-thrust", "single-leg-rdl"], "Bilateral hip thrust", ["Pelvis level", "Drive through heel", "Pause at top"], ["Hips rotating", "Using hamstring not glute", "Bench sliding"]],

      ["banded-hip-thrust", "Banded Hip Thrust", "barbell-hip-thrust", "glute-bridge", ["frog-pump", "dumbbell-hip-thrust"], "Bridge proficiency", ["Band across hips", "Push knees out", "Controlled lockout"], ["Band snapping", "Overarching", "Partial ROM"]],

      ["dumbbell-hip-thrust", "Dumbbell Hip Thrust", "barbell-hip-thrust", "glute-bridge", ["hip-thrust-machine", "banded-hip-thrust"], "Glute bridge standard", ["DB on hip crease", "Same setup as barbell", "Squeeze at top"], ["DB sliding", "Feet wrong distance", "Neck extension"]],

      ["hip-thrust-machine", "Hip Thrust Machine", "barbell-hip-thrust", "dumbbell-hip-thrust", ["glute-bridge", "reverse-hyper"], "Free-weight hip thrust base", ["Pad on hips", "Full ROM pad allows", "Control eccentric"], ["Locking out hyper", "Shrugging shoulders", "Short reps"]],

    ],

  },

  {

    sub: "Deadlift",

    exercises: [

      ["kettlebell-deadlift", "Kettlebell Deadlift", "conventional-deadlift", "hip-hinge-dowel", ["romanian-deadlift", "trap-bar-deadlift"], "Hip hinge pattern", ["Hinge to mid-shin", "Lats engaged", "Stand tall squeeze glutes"], ["Squatting the pull", "Bar drifting forward", "Rounding upper back"]],

      ["conventional-deadlift", "Conventional Deadlift", "deficit-deadlift", "kettlebell-deadlift", ["sumo-deadlift", "rack-pull"], "KB or trap bar base", ["Bar over mid-foot", "Wedge before pull", "Bar stays close"], ["Hips shooting up", "Bar away from legs", "Soft lockout"]],

      ["sumo-deadlift", "Sumo Deadlift", "conventional-deadlift", "kettlebell-sumo-squat", ["wide-stance-squat", "trap-bar-deadlift"], "Hinge and wide stance base", ["Toes out shins vertical", "Spread floor with feet", "Lock hips to bar"], ["Knees caving", "Hips too high start", "Bar drifts forward"]],

      ["paused-deadlift", "Paused Deadlift", "conventional-deadlift", "kettlebell-deadlift", ["deficit-deadlift", "pin-squat"], "Conventional pull standard", ["Pause just below knee", "Maintain lats", "Drive after pause"], ["Relaxing in pause", "Bar rolling forward", "Hitting knees"]],

      ["deficit-deadlift", "Deficit Deadlift", "conventional-deadlift", "romanian-deadlift", ["paused-deadlift", "block-pull"], "Conventional deadlift", ["Small plate deficit", "Same hip hinge", "Control off floor"], ["Deficit too large", "Hips rising first", "Rounded pull"]],

      ["rack-pull", "Rack Pull", "block-pull", "conventional-deadlift", ["stiff-leg-deadlift", "trap-bar-deadlift"], "Deadlift from floor", ["Bar at knee height", "Lockout focus", "Glutes finish"], ["Shrugging at top", "Hyperextending", "Bouncing off pins"]],

      ["block-pull", "Block Pull", "rack-pull", "conventional-deadlift", ["paused-deadlift", "snatch-grip-deadlift"], "Rack pull familiarity", ["Reduced ROM from blocks", "Same bar path", "Strong top finish"], ["Blocks too high", "Soft mid-back", "Jerking off blocks"]],

      ["stiff-leg-deadlift", "Stiff-Leg Deadlift", "romanian-deadlift", "kettlebell-deadlift", ["good-morning", "snatch-grip-deadlift"], "Romanian or KB deadlift", ["Soft knee bend", "Hinge until hamstring limit", "Bar close to legs"], ["Rounding lumbar", "Bar far from legs", "Going too heavy"]],

    ],

  },

  {

    sub: "Trap Bar",

    exercises: [

      ["trap-bar-deadlift", "Trap Bar Deadlift", "conventional-deadlift", "kettlebell-deadlift", ["trap-bar-rdl", "sumo-deadlift"], "Hinge pattern", ["Handles centered", "Push floor away", "Stand tall"], ["Squatting too upright", "Hips rising first", "Dropping chest"]],

      ["trap-bar-rdl", "Trap Bar Romanian Deadlift", "romanian-deadlift", "trap-bar-deadlift", ["dumbbell-romanian-deadlift", "landmine-rdl"], "Trap bar deadlift base", ["Hinge with neutral spine", "Handles slide down shins", "Feel hamstring stretch"], ["Rounding back", "Knees bending too much", "Short ROM"]],

      ["trap-bar-high-pull", "Trap Bar High Pull", "trap-bar-deadlift", "kettlebell-deadlift", ["upright-row", "push-press"], "Trap bar deadlift", ["Explosive hip extension", "Elbows high after hip", "Land controlled"], ["Arm pulling early", "Hyperextending", "Too heavy for speed"]],

    ],

  },

  {

    sub: "Romanian Deadlift",

    exercises: [

      ["romanian-deadlift", "Romanian Deadlift", "single-leg-rdl", "kettlebell-deadlift", ["dumbbell-romanian-deadlift", "stiff-leg-deadlift"], "Hip hinge proficiency", ["Push hips back", "Bar stays close", "Stop at hamstring tension"], ["Squatting down", "Bar drifting", "Overextending at top"]],

      ["dumbbell-romanian-deadlift", "Dumbbell Romanian Deadlift", "romanian-deadlift", "kettlebell-deadlift", ["single-leg-rdl", "b-stance-rdl"], "Bilateral RDL pattern", ["DBs trace legs", "Neutral spine", "Hinge not squat"], ["DBs swinging forward", "Rounding", "Bending knees excess"]],

      ["single-leg-rdl", "Single-Leg Romanian Deadlift", "b-stance-rdl", "dumbbell-romanian-deadlift", ["single-leg-glute-bridge", "skater-squat"], "Bilateral RDL standard", ["Hips square", "Soft knee on stance leg", "Reach long through heel"], ["Hip opening", "Rotating torso", "Loss of balance speeding up"]],

      ["b-stance-rdl", "B-Stance Romanian Deadlift", "single-leg-rdl", "romanian-deadlift", ["b-stance-squat", "landmine-rdl"], "Bilateral RDL", ["Minor back toe assist", "Load on front leg", "Same hinge as RDL"], ["Back leg taking load", "Hips rotating", "Rounding"]],

      ["landmine-rdl", "Landmine Romanian Deadlift", "romanian-deadlift", "dumbbell-romanian-deadlift", ["landmine-press", "good-morning"], "Hinge pattern", ["Bar at hip hinge", "One or two hands", "Arc follows bar path"], ["Squatting", "Bar drifting away", "Overarching"]],

      ["snatch-grip-deadlift", "Snatch-Grip Deadlift", "overhead-squat", "conventional-deadlift", ["stiff-leg-deadlift", "block-pull"], "Conventional deadlift base", ["Wide grip", "More upright start", "Long pull to lockout"], ["Grip failing", "Hips high", "Bar away from body"]],

    ],

  },

  {

    sub: "Good Morning",

    exercises: [

      ["good-morning", "Good Morning", "safety-bar-good-morning", "romanian-deadlift", ["seated-good-morning", "hip-hinge-dowel"], "Hinge with light load", ["Bar on back like squat", "Push hips back", "Soft knee bend"], ["Rounding lumbar", "Too much knee bend", "Excessive load"]],

      ["safety-bar-good-morning", "Safety Bar Good Morning", "good-morning", "romanian-deadlift", ["safety-bar-squat", "reverse-hyper"], "Good morning pattern", ["Handles light", "Hinge until hamstring limit", "Glutes finish"], ["Fighting bar camber", "Neck strain", "Good morning squat hybrid"]],

      ["seated-good-morning", "Seated Good Morning", "good-morning", "hip-hinge-dowel", ["jefferson-curl", "romanian-deadlift"], "Hip hinge awareness", ["Sit on bench edge", "Hinge with neutral spine", "Light load only"], ["Slouching seated", "Loading heavy", "Painful flexion forcing"]],

    ],

  },

  {

    sub: "Nordic",

    exercises: [

      ["nordic-curl", "Nordic Hamstring Curl", "assisted-nordic-curl", "glute-ham-raise", ["slider-hamstring-curl", "reverse-hyper"], "Eccentric hamstring control", ["Anchors secure", "Hips extended", "Lower under control"], ["Hips breaking", "Falling uncontrolled", "Short ROM"]],

      ["assisted-nordic-curl", "Assisted Nordic Curl", "nordic-curl", "slider-hamstring-curl", ["glute-ham-raise", "hip-hinge-dowel"], "Band or hand assist", ["Minimal assist at end", "Keep hips extended", "Slow lowering"], ["Too much assist", "Bending at hips", "Dropping fast"]],

      ["slider-hamstring-curl", "Slider Hamstring Curl", "assisted-nordic-curl", "glute-bridge", ["nordic-curl", "frog-pump"], "Bridge and hamstring base", ["Hips up throughout", "Slide heels to glutes", "Control out"], ["Hips dropping", "Using momentum", "Cramping without pause"]],

      ["glute-ham-raise", "Glute-Ham Raise", "nordic-curl", "assisted-nordic-curl", ["reverse-hyper", "nordic-curl"], "Nordic or GHD access", ["Toes anchored", "Hips extend then curl", "Neutral spine"], ["Hyperextending at top", "Using hip flexors", "Partial reps"]],

    ],

  },

  {

    sub: "Deadlift",

    exercises: [

      ["jefferson-curl", "Jefferson Curl", "seated-good-morning", "hip-hinge-dowel", ["reverse-hyper", "romanian-deadlift"], "Segmental flexion tolerance", ["Round one vertebra at a time", "Light weight only", "Slow controlled descent"], ["Heavy loading", "Sharp lower back pain", "Fast drop"]],

      ["reverse-hyper", "Reverse Hyperextension", "glute-ham-raise", "glute-bridge", ["nordic-curl", "hip-thrust-machine"], "Prone hip extension", ["Legs pendulum not swing", "Squeeze glutes at top", "Control down"], ["Hyperextending lumbar", "Momentum swing", "Too much height"]],

      ["cable-pull-through", "Cable Pull-Through", "romanian-deadlift", "hip-hinge-dowel", ["glute-bridge", "kettlebell-deadlift"], "Hip hinge pattern", ["Face away from stack", "Hinge with neutral spine", "Glutes finish pull"], ["Squatting movement", "Rounding back", "Arms pulling not hips"]],

    ],

  },

  {

    sub: "Push",

    exercises: [

      ["push-up", "Push-Up", "weighted-push-up", "scap-push-up", ["incline-push-up", "ring-push-up"], "Plank and scap control", ["Body line head to heel", "Elbows 45°", "Full lockout"], ["Hips sagging", "Elbows flaring 90°", "Half reps"]],

      ["incline-push-up", "Incline Push-Up", "push-up", "scap-push-up", ["floor-press", "bench-press"], "Wall or bench incline", ["Same body line as push-up", "Lower chest to edge", "Control descent"], ["Hips piking", "Partial ROM", "Hands too wide"]],

      ["floor-press", "Floor Press", "bench-press", "dumbbell-bench-press", ["close-grip-bench", "push-up"], "DB bench or push-up base", ["Pause at elbows on floor", "Legs drive stable", "Vertical forearms"], ["Bouncing off floor", "Elbows drifting", "Arching excessively"]],

      ["bench-press", "Bench Press", "close-grip-bench", "floor-press", ["incline-bench-press", "dumbbell-bench-press"], "Floor press or push-up strength", ["Shoulder blades pinched", "Bar to lower chest", "Feet driving floor"], ["Flaring elbows", "Bouncing bar", "Butt lifting"]],

      ["close-grip-bench", "Close-Grip Bench Press", "bench-press", "floor-press", ["skull-crusher", "tricep-pushdown"], "Bench press standard", ["Hands shoulder width", "Elbows tuck", "Triceps drive lockout"], ["Hands too narrow wrist pain", "Elbows flaring", "Cutting ROM"]],

      ["incline-bench-press", "Incline Bench Press", "bench-press", "incline-push-up", ["dumbbell-bench-press", "overhead-press"], "Flat bench base", ["Bench 30-45°", "Bar to upper chest", "Shoulders down"], ["Bench too steep", "Bouncing", "Loose upper back"]],

      ["dumbbell-bench-press", "Dumbbell Bench Press", "bench-press", "floor-press", ["incline-bench-press", "svend-press"], "Bench or floor press base", ["DBs neutral or slight angle", "Full ROM", "Control bottom"], ["DBs drifting", "Asymmetric press", "Over-arching"]],

      ["dips", "Dips", "weighted-dips", "push-up", ["close-grip-bench", "ring-push-up"], "Push-up and shoulder health", ["Shoulders depressed", "Slight forward lean OK", "Full depth if mobile"], ["Shoulders shrugging", "Elbows flaring pain", "Partial reps only"]],

      ["weighted-dips", "Weighted Dips", "dips", "push-up", ["bench-press", "close-grip-bench"], "Bodyweight dips standard", ["Add load gradually", "Same mechanics as dips", "Control bottom"], ["Loading before pattern", "Kipping", "Shoulder impingement ignored"]],

      ["overhead-press", "Overhead Press", "push-press", "landmine-press", ["z-press", "arnold-press"], "Push-up and scap stability", ["Ribs down glutes tight", "Bar path near face", "Lockout over mid-foot"], ["Excessive lean back", "Elbows too far forward", "Pressing around head"]],

      ["push-press", "Push Press", "overhead-press", "landmine-press", ["push-up", "bench-press"], "Strict press base", ["Dip and drive with legs", "Minimal rebend", "Lockout stable"], ["Squatting too deep dip", "Press out front", "Overusing legs"]],

      ["landmine-press", "Landmine Press", "half-kneeling-landmine-press", "push-up", ["overhead-press", "incline-push-up"], "Half-kneeling optional", ["Arc bar up", "Ribs down", "Full extension"], ["Arching back", "Feet wrong", "Short ROM"]],

      ["half-kneeling-landmine-press", "Half-Kneeling Landmine Press", "landmine-press", "push-up", ["overhead-press", "pike-push-up"], "Half-kneeling stability", ["Down knee under hip", "Press on angle", "Glute on back leg"], ["Ribs flaring", "Leaning away", "Rushing lockout"]],

      ["pike-push-up", "Pike Push-Up", "overhead-press", "push-up", ["landmine-press", "ring-push-up"], "Push-up standard", ["Hips high pike", "Head between hands", "Control descent"], ["Elbows flaring", "Hips dropping", "Neck cranking"]],

      ["ring-push-up", "Ring Push-Up", "push-up", "incline-push-up", ["ring-row", "dips"], "Push-up proficiency", ["Turn rings out at top", "Stable body line", "Control instability"], ["Rings shaking violently", "Partial ROM", "Shoulders rolling forward"]],

      ["weighted-push-up", "Weighted Push-Up", "push-up", "bench-press", ["ring-push-up", "dips"], "Push-up volume standard", ["Load on upper back", "Same line as push-up", "Full ROM"], ["Hips sag under load", "Plate sliding", "Half reps"]],

      ["tricep-pushdown", "Tricep Pushdown", "close-grip-bench", "push-up", ["skull-crusher", "dips"], "Elbow extension tolerance", ["Elbows pinned", "Full extension", "Control return"], ["Elbows drifting", "Swinging torso", "Partial reps"]],

      ["skull-crusher", "Skull Crusher", "close-grip-bench", "tricep-pushdown", ["floor-press", "bench-press"], "Pushdown or bench base", ["Elbows fixed", "Lower to forehead or behind", "Extend without flare"], ["Elbows flaring", "Bar to face crash", "Using lats to cheat"]],

      ["z-press", "Z-Press", "overhead-press", "landmine-press", ["svend-press", "pike-push-up"], "Seated press mobility", ["Legs straight seated", "No lean back", "Strict press"], ["Leaning back", "Rounding lumbar", "Legs bending"]],

      ["svend-press", "Svend Press", "dumbbell-bench-press", "push-up", ["bench-press", "incline-push-up"], "Press pattern familiarity", ["Squeeze plates together", "Press at chest height", "Constant tension"], ["Plates slipping", "Shrugging", "Using momentum"]],

    ],

  },

  {

    sub: "Pull",

    exercises: [

      ["scap-pull-up", "Scap Pull-Up", "pull-up", "dead-hang", ["band-assisted-pull-up", "inverted-row"], "Dead hang tolerance", ["Arms straight", "Depress and retract only", "Control return"], ["Bending elbows", "Shrugging up", "Using momentum"]],

      ["inverted-row", "Inverted Row", "pull-up", "scap-push-up", ["ring-row", "chest-supported-row"], "Scap pull or push base", ["Body line plank", "Chest to bar", "Squeeze at top"], ["Hips sagging", "Half reps", "Shrugging at top"]],

      ["band-assisted-pull-up", "Band-Assisted Pull-Up", "pull-up", "inverted-row", ["scap-pull-up", "lat-pulldown"], "Scap pull-up standard", ["Band secure foot or knee", "Same pull path", "Full ROM"], ["Kipping with band", "Chin only partial", "Band too heavy"]],

      ["pull-up", "Pull-Up", "weighted-pull-up", "band-assisted-pull-up", ["chin-up", "neutral-grip-pull-up"], "Inverted row strength", ["Start from dead hang", "Chest up to bar", "Control descent"], ["Kipping", "Half reps", "Shoulders forward at bottom"]],

      ["chin-up", "Chin-Up", "pull-up", "band-assisted-pull-up", ["neutral-grip-pull-up", "weighted-pull-up"], "Pull-up or row base", ["Supinated grip", "Elbows to ribs", "Full extension bottom"], ["Shrugging", "Swinging", "Incomplete lockout"]],

      ["chest-supported-row", "Chest-Supported Row", "barbell-row", "inverted-row", ["seal-row", "dumbbell-row"], "Row pattern pain-free", ["Chest on pad", "Pull elbows back", "Squeeze shoulder blades"], ["Lifting chest off pad", "Shrugging", "Using momentum"]],

      ["barbell-row", "Barbell Row", "pendlay-row", "dumbbell-row", ["chest-supported-row", "t-bar-row"], "Hinge and row base", ["Hinge parallel-ish", "Bar to lower ribs", "Lats engaged"], ["Rounding back", "Standing too upright", "Jerking weight"]],

      ["pendlay-row", "Pendlay Row", "barbell-row", "dumbbell-row", ["meadows-row", "t-bar-row"], "Barbell row standard", ["Dead stop each rep", "Explosive pull", "Return controlled"], ["Not resetting", "Hips rising", "Short ROM"]],

      ["single-arm-row", "Single-Arm Row", "dumbbell-row", "inverted-row", ["meadows-row", "cable-row"], "Bilateral row base", ["Support hand stable", "Pull to hip", "No trunk rotation"], ["Rotating torso", "Shrugging", "Using momentum"]],

      ["meadows-row", "Meadows Row", "single-arm-row", "barbell-row", ["t-bar-row", "landmine-rdl"], "Single-arm row base", ["Landmine handle", "Elbow to hip", "Stretch at bottom"], ["Torso twisting", "Rounding", "Short reps"]],

      ["weighted-pull-up", "Weighted Pull-Up", "pull-up", "chin-up", ["chest-to-bar-pull-up", "neutral-grip-pull-up"], "Strict pull-up standard", ["Add load minimal", "Same mechanics", "Full ROM"], ["Kipping with weight", "Partial reps", "Shoulder pain ignored"]],

      ["lat-pulldown", "Lat Pulldown", "pull-up", "band-assisted-pull-up", ["cable-row", "neutral-grip-pull-up"], "Scap control base", ["Thigh pad secure", "Pull to upper chest", "Control up"], ["Leaning too far back", "Pulling behind neck", "Using momentum"]],

      ["seal-row", "Seal Row", "chest-supported-row", "inverted-row", ["barbell-row", "dumbbell-row"], "Prone row setup", ["Full ROM off floor", "Squeeze at top", "No hip drive"], ["Hips lifting", "Partial reps", "Elbows flaring"]],

      ["t-bar-row", "T-Bar Row", "barbell-row", "chest-supported-row", ["pendlay-row", "meadows-row"], "Row hinge pattern", ["Chest up hinge", "Handle to sternum", "Controlled eccentric"], ["Rounded back", "Standing upright", "Jerking"]],

      ["cable-row", "Seated Cable Row", "dumbbell-row", "inverted-row", ["lat-pulldown", "face-pull"], "Row machine or band base", ["Sit tall", "Pull to belly button", "Squeeze scapulae"], ["Rounding forward", "Using body swing", "Shrugging"]],

      ["dumbbell-row", "Dumbbell Row", "single-arm-row", "inverted-row", ["chest-supported-row", "cable-row"], "Inverted row base", ["Hinge support", "Pull elbow back", "Pause at top"], ["Torso rotation", "Shrugging", "Momentum row"]],

      ["chest-to-bar-pull-up", "Chest-to-Bar Pull-Up", "weighted-pull-up", "pull-up", ["chin-up", "pull-up"], "Pull-up standard", ["Higher pull intent", "Hollow body", "Control down"], ["Excessive kip", "Shoulders rolling", "Half reps called full"]],

      ["neutral-grip-pull-up", "Neutral-Grip Pull-Up", "pull-up", "chin-up", ["towel-grip-pull-up", "band-assisted-pull-up"], "Pull-up or chin base", ["Palms facing", "Elbows to ribs", "Full hang"], ["Shrugging", "Incomplete ROM", "Swinging"]],

      ["ring-row", "Ring Row", "inverted-row", "scap-push-up", ["ring-push-up", "pull-up"], "Inverted row base", ["Walk feet to adjust load", "Body line", "Turn rings out at top"], ["Hips sagging", "Feet too easy", "Shoulders forward"]],

      ["face-pull", "Face Pull", "cable-row", "band-pull-apart", ["rear-delt-fly", "ytw"], "Band pull-apart or row base", ["Pull to face external rotate", "Ribs down", "Squeeze rear delts"], ["Shrugging", "Hyperextending lumbar", "Too heavy"]],

    ],
  },

  {

    sub: "Grip",

    exercises: [

      ["farmer-carry", "Farmer Carry", "dead-hang", "plate-pinch-hold", ["fat-grip-deadlift", "inverted-row"], "Loaded carry tolerance", ["Tall posture", "Shoulders packed", "Even steps"], ["Shrugging", "Leaning to side", "Running with load"]],

      ["dead-hang", "Dead Hang", "towel-grip-pull-up", "scap-pull-up", ["farmer-carry", "pull-up"], "Overhead shoulder tolerance", ["Shoulders engaged slightly", "Relax grip if cramping", "Breathe steady"], ["Fully relaxed impingement", "Too long too soon", "Swinging"]],

      ["plate-pinch-hold", "Plate Pinch Hold", "farmer-carry", "dead-hang", ["fat-grip-deadlift", "towel-grip-pull-up"], "Grip baseline", ["Thumb opposes fingers", "Stand tall", "Hold without shrug"], ["Using straps", "Bending elbows", "Dropping from height"]],

      ["fat-grip-deadlift", "Fat-Grip Deadlift", "conventional-deadlift", "farmer-carry", ["dead-hang", "plate-pinch-hold"], "Deadlift with double overhand", ["Same deadlift form", "Grip limits load", "Control lockout"], ["Mixed grip cheating", "Rounded pull", "Too heavy for grip"]],

      ["towel-grip-pull-up", "Towel Grip Pull-Up", "neutral-grip-pull-up", "dead-hang", ["pull-up", "plate-pinch-hold"], "Pull-up and hang base", ["Towels secure", "Crush grip throughout", "Full ROM if possible"], ["Towel slipping", "Kipping", "Elbow pain from grip"]],

    ],

  },

  {

    sub: "Shoulders",

    exercises: [

      ["lateral-raise", "Lateral Raise", "cuban-press", "band-pull-apart", ["rear-delt-fly", "upright-row"], "Pain-free shoulder abduction", ["Soft elbow bend", "Lead with elbows", "Control lowering"], ["Shrugging", "Swinging up", "Too heavy"]],

      ["cuban-press", "Cuban Press", "arnold-press", "lateral-raise", ["band-external-rotation", "face-pull"], "External rotation base", ["Light weight", "External rotate then press", "No momentum"], ["Using hip drive", "Shrugging", "Heavy load"]],

      ["arnold-press", "Arnold Press", "overhead-press", "landmine-press", ["lateral-raise", "z-press"], "Press pattern base", ["Rotate palms during press", "Ribs down", "Full lockout"], ["Arching back", "Shrugging", "Short ROM"]],

      ["upright-row", "Upright Row", "lateral-raise", "face-pull", ["trap-bar-high-pull", "cable-row"], "Shoulder elevation tolerance", ["Elbows lead wide", "Bar to chest height", "Control down"], ["Internal rotation pain", "Shrugging excessively", "Bar too high"]],

      ["rear-delt-fly", "Rear Delt Fly", "face-pull", "band-pull-apart", ["ytw", "chest-supported-row"], "Hinge or bench setup", ["Hinge chest parallel", "Lead with elbows back", "Squeeze rear delts"], ["Using traps", "Momentum swing", "Too much weight"]],

      ["bus-driver", "Bus Driver", "lateral-raise", "band-pull-apart", ["face-pull", "cuban-press"], "Plate hold tolerance", ["Plate at chest height", "Rotate like steering wheel", "Core braced"], ["Shrugging", "Arching back", "Plate too heavy"]],

    ],

  },

  {

    sub: "Rotator Cuff",

    exercises: [

      ["band-external-rotation", "Band External Rotation", "rotator-cuff-external-rotation", "band-pull-apart", ["cable-external-rotation", "face-pull"], "Elbow at side pain-free", ["Elbow 90° fixed", "Rotate hand out", "Control return"], ["Elbow drifting", "Trunk rotation", "Band too heavy"]],

      ["rotator-cuff-external-rotation", "Rotator Cuff External Rotation", "cable-external-rotation", "band-external-rotation", ["ytw", "face-pull"], "Band ER standard", ["Light DB side-lying or standing", "Slow tempo", "No pain"], ["Using deltoid", "Elbow moving", "Heavy load"]],

      ["band-internal-rotation", "Band Internal Rotation", "band-external-rotation", "band-pull-apart", ["rotator-cuff-external-rotation", "cable-external-rotation"], "External rotation base", ["Elbow at side", "Rotate toward belly", "Controlled"], ["Elbow flaring", "Trunk twist", "Forced painful ROM"]],

      ["cable-external-rotation", "Cable External Rotation", "rotator-cuff-external-rotation", "band-external-rotation", ["face-pull", "ytw"], "Band ER proficiency", ["Cable at elbow height", "Rotate out", "No trunk"], ["Stepping too far", "Shrugging", "Using momentum"]],

      ["ytw", "Y-T-W Raises", "face-pull", "band-pull-apart", ["rear-delt-fly", "band-external-rotation"], "Prone or incline tolerance", ["Light load thumbs up", "Pause each letter", "No lumbar extension"], ["Shrugging", "Too heavy", "Rushing letters"]],

    ],

  },

  {

    sub: "Neck",

    exercises: [

      ["neck-flexion-iso", "Neck Flexion Isometric", "neck-extension-iso", "chin-tuck", ["neck-lateral-flexion-iso", "weighted-neck-extension"], "No acute cervical pain", ["Hand resist forehead", "Chin tuck lightly", "Hold 5-10s"], ["Max effort cranking", "Holding breath", "Pain radiating"]],

      ["neck-extension-iso", "Neck Extension Isometric", "weighted-neck-extension", "chin-tuck", ["neck-flexion-iso", "neck-lateral-flexion-iso"], "Flexion iso tolerance", ["Hand resist back of head", "Eyes level", "Glutes engaged standing"], ["Hyperextending", "Shrugging traps", "Too much force"]],

      ["neck-lateral-flexion-iso", "Neck Lateral Flexion Isometric", "neck-flexion-iso", "chin-tuck", ["neck-extension-iso", "band-pull-apart"], "Neck iso base", ["Resist side of head", "Shoulders down", "Even both sides"], ["Shrugging", "Rotating head", "Forced painful range"]],

      ["weighted-neck-extension", "Weighted Neck Extension", "neck-extension-iso", "chin-tuck", ["neck-flexion-iso", "neck-lateral-flexion-iso"], "Isometric extension base", ["Light plate on forehead prone", "Small ROM", "High rep low load"], ["Heavy loading", "Jerking neck", "Loss of neutral"]],

    ],

  },

];



// Hinge accessories start in a second Deadlift block; redistribute to valid subcategories.
function fixSections() {
  const deadliftIdx = SECTIONS.map((s, i) => (s.sub === "Deadlift" ? i : -1)).filter((i) => i >= 0);
  if (deadliftIdx.length === 2) {
    const accIdx = deadliftIdx[1];
    const [jefferson, reverseHyper, cablePull] = SECTIONS[accIdx].exercises;
    SECTIONS.find((s) => s.sub === "Good Morning").exercises.push(jefferson);
    SECTIONS.find((s) => s.sub === "Hip Thrust").exercises.push(reverseHyper);
    SECTIONS.find((s) => s.sub === "Romanian Deadlift").exercises.push(cablePull);
    SECTIONS.splice(accIdx, 1);
  }
}
fixSections();



const BARbell_IDS = new Set([

  "hack-squat", "front-squat", "cross-arm-front-squat", "tempo-front-squat", "paused-front-squat", "zercher-squat",

  "high-bar-squat", "low-bar-squat", "paused-squat", "tempo-back-squat", "anderson-squat", "pin-squat", "wide-stance-squat",

  "overhead-squat", "safety-bar-squat", "barbell-split-squat", "barbell-walking-lunge", "front-rack-lunge",

  "barbell-hip-thrust", "conventional-deadlift", "sumo-deadlift", "paused-deadlift", "deficit-deadlift", "rack-pull",

  "block-pull", "stiff-leg-deadlift", "trap-bar-deadlift", "trap-bar-rdl", "trap-bar-high-pull", "romanian-deadlift",

  "snatch-grip-deadlift", "good-morning", "safety-bar-good-morning", "barbell-row", "pendlay-row", "t-bar-row",

  "bench-press", "close-grip-bench", "incline-bench-press", "floor-press", "overhead-press", "push-press", "z-press",

  "fat-grip-deadlift", "upright-row", "landmine-rdl", "landmine-press", "meadows-row",

]);



function inferEquipment(id, sub) {

  if (id.includes("ring")) return ["rings"];

  if (id.includes("cable") || id === "tricep-pushdown" || id === "lat-pulldown") return ["cable"];

  if (id.includes("smith") || id.includes("machine") || id === "single-leg-press" || id === "hip-thrust-machine" || id === "hack-squat") return ["machine"];

  if (id.includes("kettlebell")) return ["kettlebell"];

  if (id.includes("dumbbell") || id.startsWith("db-")) return ["dumbbell"];

  if (sub === "Step Up" || id.includes("step-up") || id === "box-squat" || id === "single-leg-box-squat") return ["box", "bodyweight"];

  if (id.includes("band") || id.includes("banded")) return ["bodyweight"];

  if (BARbell_IDS.has(id) || id.includes("barbell") || id.includes("trap-bar")) return ["barbell"];

  if (sub === "Grip" && id === "plate-pinch-hold") return ["bodyweight"];

  if (["push-up", "pull-up", "chin-up", "dip", "lunge", "squat", "plank"].some((k) => id.includes(k.replace("plank", "")))) {

    if (id.includes("weighted") || id.includes("barbell")) return ["barbell"];

  }

  const bw = [

    "sit-to-stand", "bodyweight-squat", "deep-squat-hold", "split-squat", "walking-lunge", "reverse-lunge",

    "lateral-lunge", "step-back-lunge", "pistol-squat", "skater-squat", "shrimp-squat", "atg-split-squat",

    "loaded-atg-split-squat", "cyclist-squat", "prone-split-squat", "cossack-squat", "glute-bridge",

    "single-leg-glute-bridge", "frog-pump", "push-up", "incline-push-up", "pike-push-up", "inverted-row",

    "pull-up", "chin-up", "dips", "dead-hang", "nordic-curl", "assisted-nordic-curl", "slider-hamstring-curl",

    "glute-ham-raise", "scap-pull-up", "band-assisted-pull-up", "neutral-grip-pull-up", "chest-to-bar-pull-up",

    "towel-grip-pull-up", "weighted-push-up", "ring-row", "ring-push-up", "ytw", "neck-flexion-iso",

    "neck-extension-iso", "neck-lateral-flexion-iso",

  ];

  if (bw.includes(id)) return ["bodyweight"];

  if (id.includes("dumbbell") || sub.includes("Dumbbell")) return ["dumbbell"];

  return ["barbell"];

}



function inferMuscles(id, sub) {

  if (sub === "Push") {

    if (id.includes("tricep") || id.includes("skull") || id.includes("dip") || id.includes("close-grip"))

      return { primary: ["triceps", "chest"], secondary: ["shoulders"] };

    if (id.includes("overhead") || id.includes("press") || id.includes("pike") || id.includes("z-press") || id.includes("landmine"))

      return { primary: ["shoulders", "triceps"], secondary: ["core"] };

    return { primary: ["chest", "triceps"], secondary: ["shoulders"] };

  }

  if (sub === "Pull") return { primary: ["back", "biceps"], secondary: ["shoulders"] };

  if (sub === "Grip") return { primary: ["biceps", "back"], secondary: ["shoulders"] };

  if (sub === "Shoulders") return { primary: ["shoulders"], secondary: ["back"] };

  if (sub === "Rotator Cuff") return { primary: ["shoulders"], secondary: ["back"] };

  if (sub === "Neck") return { primary: ["shoulders"], secondary: ["core"] };

  if (sub === "Nordic" || id.includes("hamstring") || id.includes("nordic") || id.includes("slider"))

    return { primary: ["hamstrings"], secondary: ["glutes"] };

  if (sub === "Glute Bridge" || sub === "Hip Thrust") return { primary: ["glutes"], secondary: ["hamstrings", "core"] };

  if (sub.includes("Deadlift") || sub === "Romanian Deadlift" || sub === "Trap Bar" || sub === "Good Morning" || id === "cable-pull-through" || id === "reverse-hyper" || id === "jefferson-curl")

    return { primary: ["hamstrings", "glutes"], secondary: ["back", "core"] };

  if (sub === "Lunge" || sub === "Split Squat" || sub === "Step Up" || sub === "Single Leg" || sub === "ATG Split Squat")

    return { primary: ["quads", "glutes"], secondary: ["hamstrings"] };

  return { primary: ["quads", "glutes"], secondary: ["core"] };

}



function inferContra(sub, id) {

  if (sub === "Push" || sub === "Shoulders" || sub === "Rotator Cuff") return ["shoulder"];

  if (sub === "Neck") return ["shoulder"];

  if (sub === "Pull" && id.includes("upright")) return ["shoulder"];

  if (sub === "Grip") return ["shoulder"];

  if (sub === "Good Morning" || id === "jefferson-curl" || id.includes("deadlift") || id.includes("rdl") || id === "reverse-hyper" || id === "cable-pull-through")

    return ["lower_back"];

  if (sub === "Nordic") return ["knee", "lower_back"];

  if (sub === "Lunge" || sub === "Split Squat" || sub === "Step Up" || sub === "Single Leg" || sub === "ATG Split Squat")

    return ["knee"];

  return ["knee", "lower_back"];

}



function inferJointStress(sub, id) {

  if (sub === "Neck" || sub === "Rotator Cuff") return { shoulder: "low" };

  if (sub === "Push" || sub === "Shoulders")

    return { shoulder: id.includes("overhead") || id.includes("dip") ? "moderate" : "moderate", lowerBack: "low" };

  if (sub === "Pull") return { shoulder: "moderate", lowerBack: id.includes("row") || id.includes("deadlift") ? "moderate" : "low" };

  if (sub.includes("Deadlift") || sub === "Romanian Deadlift" || sub === "Good Morning")

    return { lowerBack: "high", knee: "moderate" };

  if (sub === "Nordic") return { knee: "moderate", lowerBack: "low" };

  if (sub === "Lunge" || sub === "Split Squat" || sub === "Single Leg") return { knee: "moderate", lowerBack: "low" };

  return { knee: "moderate", lowerBack: "moderate" };

}



function inferMeta(id, sub) {

  let difficulty = 3;

  let fatigueCost = 55;

  const easy = new Set([

    "sit-to-stand", "box-squat", "glute-bridge", "frog-pump", "incline-push-up", "band-assisted-pull-up",

    "assisted-nordic-curl", "dead-hang", "ytw", "band-external-rotation", "band-internal-rotation",

    "neck-flexion-iso", "neck-extension-iso", "neck-lateral-flexion-iso", "scap-pull-up", "face-pull",

  ]);

  const hard = new Set([

    "overhead-squat", "pistol-squat", "nordic-curl", "snatch-grip-deadlift", "anderson-squat", "weighted-pull-up",

    "chest-to-bar-pull-up", "shrimp-squat", "deficit-deadlift", "z-press", "towel-grip-pull-up", "cyclist-squat",

  ]);

  const heavy = new Set([

    "conventional-deadlift", "sumo-deadlift", "low-bar-squat", "bench-press", "front-squat", "trap-bar-deadlift",

    "barbell-hip-thrust", "back-squat", "high-bar-squat", "block-pull", "rack-pull",

  ]);

  if (easy.has(id)) {

    difficulty = 1;

    fatigueCost = 30;

  } else if (hard.has(id)) {

    difficulty = 5;

    fatigueCost = 85;

  } else if (heavy.has(id) || id.includes("barbell") && (sub.includes("Squat") || sub === "Deadlift")) {

    difficulty = 4;

    fatigueCost = 75;

  } else if (sub === "Rotator Cuff" || sub === "Neck") {

    difficulty = 2;

    fatigueCost = 35;

  }

  fatigueCost = Math.min(90, Math.max(30, fatigueCost));

  const recoveryCost = Math.min(80, Math.max(25, Math.round(fatigueCost * 0.85)));

  return { difficulty, fatigueCost, recoveryCost };

}



function sanitizeLinks(id, links, batchIds) {

  return links.map((link) => {

    if (batchIds.has(link) || SAFE_ANCHORS.has(link)) return link;

    // fallback to safe anchor by family

    if (link.includes("muscle-up") || link.includes("clamshell") || link.includes("sleeper") || link.includes("suitcase"))

      return SAFE_ANCHORS.has("movement-prep") ? "movement-prep" : "goblet-squat";

    return "movement-prep";

  });

}



function emitExercise([id, name, prog, reg, alts, prereq, cues, mistakes], sub) {

  const dbCat = UPPER_SUBS.has(sub) ? "upper_body" : "lower_body";

  const movementPattern = PATTERN_BY_SUB[sub] ?? "squat";

  const equipment = inferEquipment(id, sub);

  const { primary, secondary } = inferMuscles(id, sub);

  const contraindications = inferContra(sub, id);

  const jointStress = inferJointStress(sub, id);

  const { difficulty, fatigueCost, recoveryCost } = inferMeta(id, sub);

  const painArea = contraindications[0];

  const altsArr = Array.isArray(alts) ? alts : [alts];

  const equipSwap =

    equipment.includes("barbell")

      ? "No barbell: use dumbbell or kettlebell alternative from graph"

      : equipment.includes("machine")

        ? "No machine: use barbell or dumbbell regression from graph"

        : equipment.includes("cable")

          ? "No cable: use band or dumbbell alternative from graph"

          : "No equipment: use bodyweight regression from graph";



  return `  batch2Exercise({
    id: "${id}",
    name: "${name}",
    subcategory: "${sub}",
    databaseCategory: "${dbCat}",
    movementPattern: "${movementPattern}",
    equipment: ${JSON.stringify(equipment)},
    primaryMuscles: ${JSON.stringify(primary)},
    secondaryMuscles: ${JSON.stringify(secondary)},
    contraindications: ${JSON.stringify(contraindications)},
    progressions: ${JSON.stringify([prog])},
    regressions: ${JSON.stringify([reg])},
    alternatives: ${JSON.stringify(altsArr.length >= 2 ? altsArr : [...altsArr, reg, prog])},
    prerequisites: ${JSON.stringify([prereq])},
    coachingCues: ${JSON.stringify(cues)},
    commonMistakes: ${JSON.stringify(mistakes)},
    jointStress: ${JSON.stringify(jointStress)},
    painSwap: { area: "${painArea}", swapTo: "${reg}" },
    equipmentSwap: ${JSON.stringify(equipSwap)},
    difficulty: ${difficulty},
    fatigueCost: ${fatigueCost},
    recoveryCost: ${recoveryCost},
  })`;
}



const batchIds = new Set(SECTIONS.flatMap((s) => s.exercises.map((e) => e[0])));



// Sanitize all graph links

for (const section of SECTIONS) {

  for (const ex of section.exercises) {

    ex[2] = sanitizeLinks(ex[0], [ex[2]], batchIds)[0];

    ex[3] = sanitizeLinks(ex[0], [ex[3]], batchIds)[0];

    ex[4] = sanitizeLinks(ex[0], ex[4], batchIds);

  }

}



const blocks = SECTIONS.map(

  (section) =>

    `  // ── ${section.sub} (${section.exercises.length}) ──\n` +

    section.exercises.map((e) => emitExercise(e, section.sub)).join(",\n")

);



const header = `/**
 * ATHLETE Master Exercise Database — Batch 2: Strength
 * 150 curated exercises. Run build to materialize.
 */
import { batch2Exercise } from "../data/exercises/batches/batch2/authoring";
import type { CompactExerciseInput } from "../types/masterExercise";

export function getBatch2Exercises(): CompactExerciseInput[] {
  return BATCH2_EXERCISES;
}

const BATCH2_EXERCISES: CompactExerciseInput[] = [
`;



const footer = `

];

`;



fs.writeFileSync(OUT, header + blocks.join(",\n") + footer);

const count = SECTIONS.reduce((n, s) => n + s.exercises.length, 0);



const linkErrors = [];

for (const ex of SECTIONS.flatMap((s) => s.exercises)) {

  const [id, , prog, reg, alts] = ex;

  for (const link of [prog, reg, ...alts]) {

    if (!batchIds.has(link) && !SAFE_ANCHORS.has(link)) {

      linkErrors.push(`${id} → ${link}`);

    }

  }

}



console.log(`Wrote ${count} exercises to ${OUT}`);

if (count !== 150) console.error(`Expected 150 exercises, got ${count}`);

if (linkErrors.length) console.error("Unresolved links:", linkErrors.slice(0, 10).join(", "));


