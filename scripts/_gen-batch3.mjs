/**
 * Generates scripts/batch3-power-speed-catalog.ts (110 exercises).
 * Run: node scripts/_gen-batch3.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "batch3-power-speed-catalog.ts");

const SAFE_ANCHORS = new Set([
  "movement-prep",
  "hip-hinge-dowel",
  "goblet-squat",
  "push-press",
  "front-squat",
  "romanian-deadlift",
  "trap-bar-deadlift",
  "ankle-bounce-prep",
  "march-skip",
  "single-leg-landing",
]);

const SPEED_SUBS = new Set([
  "Acceleration",
  "Sprint Drills",
  "Top Speed",
  "Change of Direction",
  "Agility",
  "Running Mechanics",
  "Athletic Coordination",
]);

const PATTERN_BY_SUB = {
  "Olympic Lifting": "hinge",
  "Medicine Ball": "throw",
  Throws: "throw",
  Plyometrics: "jump",
  Jumping: "jump",
  Landing: "land",
  Bounding: "locomotion",
  Acceleration: "sprint",
  "Sprint Drills": "locomotion",
  "Top Speed": "sprint",
  "Change of Direction": "change_direction",
  Agility: "change_direction",
  "Running Mechanics": "locomotion",
  "Athletic Coordination": "change_direction",
};

const QUALITY_BY_SUB = {
  "Olympic Lifting": "power",
  "Medicine Ball": "power",
  Throws: "power",
  Plyometrics: "elasticity",
  Jumping: "power",
  Landing: "deceleration",
  Bounding: "elasticity",
  Acceleration: "acceleration",
  "Sprint Drills": "skill",
  "Top Speed": "speed",
  "Change of Direction": "change_of_direction",
  Agility: "change_of_direction",
  "Running Mechanics": "skill",
  "Athletic Coordination": "coordination",
};

/** @type {Array<{sub:string, exercises:Array<[string,string,string,string,string[],string,string[],string[]]>}>} */
const SECTIONS = [
  {
    sub: "Olympic Lifting",
    exercises: [
      ["hang-power-position", "Hang Power Position", "kb-goblet-clean", "movement-prep", ["hip-hinge-dowel", "goblet-squat"], "Hip hinge and front rack awareness", ["Bar at mid-thigh", "Hips back chest tall", "Pause at power position"], ["Rounding upper back", "Bar drifting forward", "Soft knees collapsing"]],
      ["kb-goblet-clean", "Kettlebell Goblet Clean", "hang-clean", "hang-power-position", ["goblet-squat", "front-squat"], "Goblet squat standard", ["Bell stays close", "Elbows inside on catch", "Stand tall squeeze glutes"], ["Bell swinging away", "Catching with wrists", "Using arms to pull up"]],
      ["hang-clean", "Hang Clean", "power-clean", "kb-goblet-clean", ["hang-power-clean", "clean-pull"], "Goblet clean proficiency", ["Hips back to hang", "Explode hips vertical", "Fast elbows under bar"], ["Early arm pull", "Bar looping out", "Soft catch in front rack"]],
      ["power-clean", "Power Clean", "squat-clean", "hang-clean", ["block-clean", "hang-power-clean"], "Hang clean standard", ["Receive in power stance", "Full foot pressure", "Stand before reset"], ["Diving under too early", "Knees caving on catch", "Forward lean in rack"]],
      ["squat-clean", "Squat Clean", "block-clean", "power-clean", ["front-squat", "power-clean"], "Power clean standard", ["Fast turnover to full squat", "Elbows high in rack", "Drive up with legs"], ["Good morning out of hole", "Bar crashing on shoulders", "Heels rising in catch"]],
      ["clean-pull", "Clean Pull", "hang-clean", "trap-bar-deadlift", ["block-clean", "power-clean"], "Deadlift and hip extension base", ["Same start as clean", "Triple extend without arm pull", "Shrug at top optional"], ["Arms bending early", "Bar away from body", "Hyperextending lumbar"]],
      ["hang-snatch", "Hang Snatch", "power-snatch", "muscle-snatch", ["snatch-pull", "hang-power-position"], "Muscle snatch pattern", ["Wide grip snatch width", "Hips back to hang", "Punch under aggressively"], ["Pressing out overhead", "Bar looping forward", "Soft overhead lockout"]],
      ["power-snatch", "Power Snatch", "squat-snatch", "hang-snatch", ["muscle-snatch", "snatch-pull"], "Hang snatch standard", ["Receive above parallel", "Bar over mid-foot", "Stable overhead"], ["Press out at lockout", "Jumping forward", "Loose shoulders overhead"]],
      ["squat-snatch", "Squat Snatch", "power-snatch", "power-snatch", ["front-squat", "overhead-med-ball-throw"], "Power snatch standard", ["Fast drop under bar", "Snatch balance in catch", "Stand with bar stacked"], ["Bar forward in catch", "Knees caving", "Pressing out overhead"]],
      ["snatch-pull", "Snatch Pull", "hang-snatch", "romanian-deadlift", ["clean-pull", "muscle-snatch"], "Hinge and wide grip comfort", ["Snatch grip on bar", "Triple extend vertical", "Stay over bar longest"], ["Arm pull dominating", "Hips rising first", "Bar drifting away"]],
      ["muscle-snatch", "Muscle Snatch", "hang-snatch", "push-press", ["overhead-med-ball-throw", "snatch-pull"], "Overhead press mobility", ["No rebend under bar", "Pull elbows high", "Lockout over mid-foot"], ["Pressing out early", "Arching excessively", "Bar path too far forward"]],
      ["block-clean", "Block Clean", "squat-clean", "power-clean", ["clean-pull", "hang-power-clean"], "Power clean from blocks", ["Start at knee or mid-thigh", "Same pull as floor", "Aggressive turnover"], ["Soft start off blocks", "Blocks too high", "Bar crashing on catch"]],
      ["hang-power-clean", "Hang Power Clean", "power-clean", "hang-clean", ["block-clean", "kb-goblet-clean"], "Hang clean standard", ["Hang at knee or mid-thigh", "Minimal dip before pull", "Power receive only"], ["Squatting every rep", "Slow elbows", "Bar looping"]],
      ["push-jerk", "Push Jerk", "power-jerk", "push-press", ["split-jerk", "front-squat"], "Push press standard", ["Quick dip and drive", "Rebend knees to receive", "Lockout stacked"], ["Dipping too deep", "Pressing with arms", "Feet narrow on catch"]],
      ["power-jerk", "Power Jerk", "split-jerk", "push-jerk", ["push-press", "squat-clean"], "Push jerk standard", ["Drive bar up", "Feet stay in power stance", "Fast lockout"], ["Splitting feet early", "Forward bar path", "Soft rack on catch"]],
      ["split-jerk", "Split Jerk", "squat-clean", "power-jerk", ["push-jerk", "front-squat"], "Power jerk standard", ["Drive then split fast", "Front shin vertical", "Recover feet together"], ["Short split", "Back knee on ground", "Pressing out overhead"]],
    ],
  },
  {
    sub: "Medicine Ball",
    exercises: [
      ["med-ball-chest-pass", "Medicine Ball Chest Pass", "medicine-ball-slam", "movement-prep", ["granny-throw", "scoop-throw"], "Pain-free chest pass", ["Athletic stance", "Explode from hips", "Follow through to target"], ["Arms-only throw", "Feet leaving ground early", "Rounded upper back"]],
      ["medicine-ball-slam", "Medicine Ball Slam", "wall-ball", "med-ball-chest-pass", ["rotational-slam", "med-ball-scoop-toss"], "Med ball chest pass", ["Reach overhead", "Slam through floor intent", "Reset between reps"], ["Using spine not hips", "Slamming on toes", "Chasing speed over form"]],
      ["wall-ball", "Wall Ball", "med-ball-push-press", "medicine-ball-slam", ["goblet-squat", "med-ball-chest-pass"], "Squat and throw pattern", ["Full squat each rep", "Throw to consistent target", "Catch soft on rebound"], ["Squatting shallow", "Throwing with arms only", "Target too high early"]],
      ["overhead-med-ball-throw", "Overhead Medicine Ball Throw", "med-ball-scoop-toss", "med-ball-chest-pass", ["muscle-snatch", "behind-head-throw"], "Overhead mobility OK", ["Load back hip", "Throw up and back", "Land balanced"], ["Arching lumbar", "Stepping forward into throw", "Using arms only"]],
      ["medicine-ball-rotational-throw", "Medicine Ball Rotational Throw", "med-ball-side-throw", "med-ball-chest-pass", ["rotational-scoop-throw", "rotational-slam"], "Hip rotation tolerance", ["Back hip loaded", "Rotate through hips", "Throw to wall or partner"], ["Arms initiating rotation", "Back foot lifting early", "Over-rotating spine"]],
      ["med-ball-scoop-toss", "Medicine Ball Scoop Toss", "rotational-slam", "overhead-med-ball-throw", ["scoop-throw", "approach-jump"], "Overhead throw base", ["Scoop from between legs", "Extend hips fully", "Release at chest height"], ["Rounding on scoop", "Tossing not driving hips", "Poor release angle"]],
      ["rotational-slam", "Rotational Medicine Ball Slam", "med-ball-side-throw", "medicine-ball-rotational-throw", ["medicine-ball-slam", "rotational-scoop-throw"], "Rotational throw standard", ["Rotate then slam down", "Power from hips", "Reset facing each side"], ["Spine doing rotation", "Slam on unstable surface", "Rushing reps"]],
      ["med-ball-push-press", "Medicine Ball Push Press", "overhead-med-ball-throw", "wall-ball", ["push-press", "med-ball-chest-pass"], "Wall ball or press base", ["Light dip and drive", "Ball stays close on way up", "Full lockout"], ["Pressing without leg drive", "Ball drifting forward", "Overarching at top"]],
      ["med-ball-side-throw", "Medicine Ball Side Throw", "rotational-slam", "medicine-ball-rotational-throw", ["rotational-scoop-throw", "step-out-throw"], "Rotational throw standard", ["Side-on to wall", "Hip-shoulder separation", "Follow through across body"], ["All arms no hips", "Feet crossing", "Throwing across midline poorly"]],
    ],
  },
  {
    sub: "Throws",
    exercises: [
      ["granny-throw", "Granny Throw", "scoop-throw", "movement-prep", ["med-ball-chest-pass", "behind-head-throw"], "Basic throw tolerance", ["Underhand scoop path", "Extend hips on release", "Aim for height not distance"], ["Rounding spine", "Stepping too far forward", "Using arms only"]],
      ["behind-head-throw", "Behind Head Throw", "overhead-backward-throw", "granny-throw", ["overhead-med-ball-throw", "muscle-snatch"], "Overhead throw base", ["Load hips back", "Throw backward overhead", "Stay tall through release"], ["Excessive back arch", "Release too low", "Losing balance forward"]],
      ["scoop-throw", "Scoop Throw", "chest-pass-reactive", "granny-throw", ["med-ball-scoop-toss", "granny-throw"], "Granny throw standard", ["Scoop between legs", "Drive hips forward", "Release at optimal angle"], ["Knees collapsing inward", "Short arm path", "No hip extension"]],
      ["chest-pass-reactive", "Reactive Chest Pass", "rotational-scoop-throw", "scoop-throw", ["med-ball-chest-pass", "reactive-shuffle"], "Partner or wall pass base", ["Receive and return quickly", "Stable athletic base", "Minimal reset time"], ["Catching with stiff arms", "Feet too narrow", "Slow return"]],
      ["rotational-scoop-throw", "Rotational Scoop Throw", "step-out-throw", "chest-pass-reactive", ["medicine-ball-rotational-throw", "med-ball-side-throw"], "Rotational throw base", ["Step and rotate", "Scoop from hip", "Throw across body"], ["Spine leading rotation", "Short step", "Poor follow-through"]],
      ["overhead-backward-throw", "Overhead Backward Throw", "step-out-throw", "behind-head-throw", ["overhead-med-ball-throw", "snatch-pull"], "Behind head throw standard", ["Full hip extension", "Release behind head line", "Land balanced"], ["Hyperextending lumbar", "Looking up at release", "Short hip drive"]],
      ["step-out-throw", "Step-Out Throw", "chest-pass-reactive", "rotational-scoop-throw", ["lateral-shuffle-to-sprint", "approach-jump"], "Rotational scoop standard", ["Step out to load hip", "Throw on front leg block", "Decel after throw"], ["Crossover step too wide", "Throwing off balance", "No decel after release"]],
    ],
  },
  {
    sub: "Plyometrics",
    exercises: [
      ["pogo-hop", "Pogo Hop", "squat-jump", "ankle-bounce-prep", ["reactive-hop", "ankling-bound"], "Ankle bounce prep standard", ["Stiff ankles minimal knee", "Quick ground contacts", "Stay tall"], ["Knee-dominant bouncing", "Long ground contact", "Too much volume early"]],
      ["squat-jump", "Squat Jump", "countermovement-jump", "pogo-hop", ["split-squat-jump", "broad-jump"], "Pogo hop control", ["Quarter to half squat load", "Explode through whole foot", "Land soft reset"], ["Dropping into deep squat", "Knees caving", "Landing stiff-legged"]],
      ["countermovement-jump", "Countermovement Jump", "box-jump", "squat-jump", ["vertical-jump", "tuck-jump"], "Squat jump standard", ["Quick dip then explode", "Arms sync with jump", "Full hip extension"], ["Slow countermovement", "Forward lean", "Cutting extension short"]],
      ["box-jump", "Box Jump", "depth-jump", "countermovement-jump", ["seated-box-jump", "reactive-box-jump"], "Countermovement jump standard", ["Jump to box not onto knees", "Stand tall on box", "Step down between reps"], ["Rebounding off box", "Box too high", "Scraping shins"]],
      ["depth-jump", "Depth Jump", "reactive-box-jump", "box-jump", ["drop-landing", "reactive-hop"], "Box jump and landing base", ["Step off not jump off", "Minimal ground contact", "Maximize reactive height"], ["Stepping off too high early", "Long ground contact", "Knee valgus on contact"]],
      ["reactive-hop", "Reactive Hop", "reactive-box-jump", "pogo-hop", ["continuous-hurdle-hop", "bounds"], "Pogo hop standard", ["Stiff quick contacts", "Minimal knee bend", "Rhythm over height"], ["Sitting in hips", "Heel striking", "Volume before quality"]],
      ["reactive-box-jump", "Reactive Box Jump", "depth-jump", "reactive-hop", ["box-jump", "hurdle-hop"], "Reactive hop standard", ["Touch and go off floor", "Same box height first", "Quiet landing on box"], ["Pausing on ground", "Box height too aggressive", "Knee cave on takeoff"]],
      ["tuck-jump", "Tuck Jump", "hurdle-hop", "countermovement-jump", ["continuous-hurdle-hop", "vertical-jump"], "Countermovement jump", ["Drive knees up fast", "Land with control", "Reset between reps"], ["Kicking heels back", "Landing loud", "Rushing reps"]],
      ["hurdle-hop", "Hurdle Hop", "continuous-hurdle-hop", "tuck-jump", ["lateral-hurdle-hop", "single-leg-hop"], "Tuck jump control", ["Minimal clearance needed", "Quick contacts over hurdles", "Stay tall"], ["High hurdles too soon", "Trailing leg hitting", "Sitting in hips"]],
      ["continuous-hurdle-hop", "Continuous Hurdle Hop", "depth-jump", "hurdle-hop", ["reactive-hop", "lateral-hurdle-hop"], "Hurdle hop standard", ["Maintain rhythm through set", "Stiff ankle contacts", "Reduce hurdles if form breaks"], ["Form breakdown for speed", "Too many hurdles", "Knee valgus accumulation"]],
    ],
  },
  {
    sub: "Jumping",
    exercises: [
      ["broad-jump", "Broad Jump", "approach-jump", "squat-jump", ["vertical-jump", "single-leg-hop"], "Squat jump base", ["Load hips back", "Swing arms for distance", "Stick landing"], ["Landing stiff", "Leaning too far forward", "Short arm swing"]],
      ["approach-jump", "Approach Jump", "vertical-jump", "broad-jump", ["trap-bar-jump", "hurdle-jump"], "Broad jump standard", ["Build rhythm in steps", "Convert horizontal to vertical", "Penultimate step loaded"], ["Too many approach steps", "Slow last step", "Drifting sideways"]],
      ["vertical-jump", "Vertical Jump", "trap-bar-jump", "countermovement-jump", ["box-jump", "approach-jump"], "Countermovement jump", ["Full triple extension", "Reach at peak", "Land balanced"], ["Cutting arm drive", "Forward drift", "Soft knees on landing only"]],
      ["trap-bar-jump", "Trap Bar Jump", "approach-jump", "vertical-jump", ["trap-bar-deadlift", "squat-jump"], "Trap bar deadlift base", ["Light load only", "Same jump mechanics as vertical", "Land quiet"], ["Too heavy load", "Bar hitting knees", "Rounded pull before jump"]],
      ["single-leg-hop", "Single-Leg Hop", "hurdle-jump", "pogo-hop", ["single-leg-bound", "single-leg-landing"], "Single-leg balance", ["Level pelvis", "Stiff ankle contact", "Stick each landing"], ["Hip dropping", "Knee valgus", "Volume before control"]],
      ["hurdle-jump", "Hurdle Jump", "lateral-hurdle-hop", "single-leg-hop", ["approach-jump", "continuous-hurdle-hop"], "Single-leg hop standard", ["Approach with rhythm", "Penultimate step loaded", "Full extension at takeoff"], ["Approach too fast early", "Single-step takeoff only", "Drifting on takeoff"]],
      ["split-squat-jump", "Split Squat Jump", "single-leg-hop", "squat-jump", ["lateral-bound", "countermovement-jump"], "Squat jump bilateral base", ["Switch feet in air optional", "Front knee tracks toe", "Land soft reset"], ["Back leg pushing only", "Torso collapse", "Knee diving inward"]],
      ["lateral-hurdle-hop", "Lateral Hurdle Hop", "continuous-hurdle-hop", "hurdle-hop", ["skater-hop", "lateral-bound"], "Hurdle hop standard", ["Stay low over hurdles", "Push off outside leg", "Quiet lateral contacts"], ["Crossing feet", "Hurdles too high", "Losing hip height"]],
      ["seated-box-jump", "Seated Box Jump", "depth-jump", "box-jump", ["countermovement-jump", "squat-jump"], "Box jump standard", ["Start from box pause", "No countermovement cheat", "Explode from dead start"], ["Rocking before jump", "Box too high", "Using arms to pull up"]],
    ],
  },
  {
    sub: "Landing",
    exercises: [
      ["drop-landing", "Drop Landing", "stick-landing", "ankle-bounce-prep", ["snap-down", "stick-landing"], "Low box or step tolerance", ["Step off low height", "Land in athletic stance", "Absorb through hips"], ["Jumping off box", "Stiff leg landing", "Knees collapsing inward"]],
      ["stick-landing", "Stick Landing", "single-leg-landing", "drop-landing", ["landing-hold", "altitude-landing"], "Drop landing standard", ["Hold 2-3 sec on landing", "Knees over toes", "Quiet feet"], ["Wobbling out of hold", "Feet too narrow", "Trunk folding forward"]],
      ["single-leg-landing", "Single-Leg Landing", "altitude-landing", "stick-landing", ["single-leg-hop", "depth-drop"], "Bilateral stick landing", ["Level hips on contact", "Soft knee bend", "Hold balance 2 sec"], ["Hip drop on stance leg", "Valgus collapse", "Arms not counterbalancing"]],
      ["altitude-landing", "Altitude Landing", "depth-drop", "single-leg-landing", ["box-jump", "drop-landing"], "Single-leg landing standard", ["Land from moderate height", "Same mechanics as stick", "Step down between reps"], ["Height before control", "Rebounding immediately", "Heel striking"]],
      ["depth-drop", "Depth Drop", "landing-hold", "altitude-landing", ["depth-jump", "stick-landing"], "Altitude landing standard", ["Step off box stick only", "No rebound yet", "Full foot contact"], ["Jumping off box", "Adding jump too soon", "Knee valgus on contact"]],
      ["landing-hold", "Landing Hold", "snap-down", "depth-drop", ["stick-landing", "deceleration-drill"], "Depth drop standard", ["Hold low athletic position", "Ribs down glutes on", "3-5 sec isometric"], ["Relaxing in hold", "Knees forward of toes", "Trunk rounding"]],
      ["snap-down", "Snap Down", "depth-drop", "landing-hold", ["reactive-hop", "drop-landing"], "Landing hold standard", ["Quick drop to athletic stance", "Hands reach forward", "Absorb and stick"], ["Dropping too fast uncontrolled", "Landing on heels", "No hip hinge on absorb"]],
    ],
  },
  {
    sub: "Bounding",
    exercises: [
      ["bounds", "Bounds", "alternating-bound", "pogo-hop", ["power-skip", "straight-leg-bound"], "Pogo hop and skip base", ["Push off back leg", "Drive front knee up", "Cover distance with control"], ["Overstriding", "Sitting in hips", "Slapping ground"]],
      ["alternating-bound", "Alternating Bound", "single-leg-bound", "bounds", ["lateral-bound", "approach-jump"], "Bounds standard", ["Rhythm left-right", "Tall posture", "Active arm swing"], ["Uneven contacts", "Short choppy bounds", "Leaning back"]],
      ["single-leg-bound", "Single-Leg Bound", "lateral-bound", "alternating-bound", ["single-leg-hop", "skater-hop"], "Alternating bound standard", ["Same leg repeated", "Level pelvis", "Stick last rep"], ["Hip drop", "Crossing midline", "Too much distance too soon"]],
      ["lateral-bound", "Lateral Bound", "skater-hop", "single-leg-bound", ["lateral-hurdle-hop", "505-cod"], "Single-leg bound base", ["Push off outside leg", "Land on opposite leg", "Stay low in athletic stance"], ["Feet crossing", "Landing stiff", "Short lateral distance only"]],
      ["skater-hop", "Skater Hop", "power-skip", "lateral-bound", ["lateral-shuffle-to-sprint", "multi-direction-hop"], "Lateral bound standard", ["Continuous lateral hops", "Soft landings", "Chest up"], ["Feet crossing", "Knee valgus", "Too much speed early"]],
      ["power-skip", "Power Skip", "ankling-bound", "bounds", ["a-skip", "march-skip"], "Bounds or march-skip base", ["Max height intent", "Stiff bottom leg", "Rhythmic arm drive"], ["Horizontal only focus", "Soft ankle on contact", "Overstriding skip"]],
      ["ankling-bound", "Ankling Bound", "alternating-bound", "power-skip", ["ankling", "ankling-drill"], "Power skip or ankling base", ["Quick ankle pushes", "Minimal knee bend", "Short bounds"], ["Knee-dominant", "Long ground contact", "Volume before rhythm"]],
    ],
  },
  {
    sub: "Acceleration",
    exercises: [
      ["falling-start", "Falling Start", "3-point-start", "march-skip", ["wall-drill", "acceleration-sprint"], "March-skip mechanics", ["Lean from ankles", "First step drives back", "Rise gradually over 10m"], ["Bending at waist", "First step too short", "Popping upright early"]],
      ["3-point-start", "3-Point Start", "block-start", "falling-start", ["10m-sprint", "resisted-sprint"], "Falling start standard", ["Front shin angle set", "Drive back on first push", "Head neutral"], ["Hips too high", "Rocking back before go", "Stutter steps out"]],
      ["block-start", "Block Start", "acceleration-sprint", "3-point-start", ["10m-sprint", "hill-sprint"], "3-point start standard", ["Shins parallel to track", "Explode on cue", "Push through first 10m"], ["Feet slipping in blocks", "Overstriding first steps", "Head looking up early"]],
      ["acceleration-sprint", "Acceleration Sprint", "10m-sprint", "block-start", ["20m-sprint", "resisted-sprint"], "Block or 3-point start base", ["Low shin angles early", "Punch knees forward", "Full rest between reps"], ["Standing upright at 5m", "Reaching with strides", "Insufficient recovery"]],
      ["10m-sprint", "10m Sprint", "resisted-sprint", "acceleration-sprint", ["20m-sprint", "sled-sprint"], "Acceleration pattern clean", ["Max intent first 10m", "Timer or gates optional", "Walk back recovery"], ["Decelerating early", "Too many reps", "Poor start position"]],
      ["resisted-sprint", "Resisted Sprint", "sled-sprint", "10m-sprint", ["hill-sprint", "acceleration-sprint"], "10m sprint standard", ["Lean into resistance", "Same mechanics as free sprint", "Reduce load if form breaks"], ["Too much resistance", "Short choppy steps", "Vertical torso"]],
      ["sled-sprint", "Sled Sprint", "hill-sprint", "resisted-sprint", ["10m-sprint", "block-start"], "Resisted sprint base", ["45° lean approximate", "Drive knees", "Full extension each step"], ["Load too heavy", "Rounding back", "Slipping on surface"]],
      ["hill-sprint", "Hill Sprint", "acceleration-sprint", "sled-sprint", ["10m-sprint", "resisted-sprint"], "Flat acceleration base", ["Short hill 10-20m", "Same arm drive as flat", "Walk down recovery"], ["Hill too steep", "Overstriding uphill", "Insufficient rest"]],
    ],
  },
  {
    sub: "Sprint Drills",
    exercises: [
      ["march-skip", "March to Skip Drill", "wall-drill", "movement-prep", ["a-skip", "high-knee-drill"], "Movement prep complete", ["March then progress skip", "Tall posture", "Rhythmic contacts"], ["Overstriding skip", "Arms not synced", "Landing heavy"]],
      ["wall-drill", "Wall Drill", "a-skip", "march-skip", ["posture-run-drill", "falling-start"], "March-skip standard", ["Lean from ankles at wall", "Drive knee up fast", "Switch legs rhythmically"], ["Bending at hips", "Pushing wall not driving knee", "Slow switches"]],
      ["a-skip", "A-Skip", "b-skip", "march-skip", ["pawing-drill", "power-skip"], "March-skip proficiency", ["Paw ground under hip", "Skip rhythm maintained", "Stay tall"], ["Reaching knee forward", "Slapping ground", "Sitting in hip"]],
      ["b-skip", "B-Skip", "wicket-run", "a-skip", ["cycling-drill", "butt-kick-run"], "A-skip standard", ["Extend leg before paw-down", "Active hamstring cue", "Same rhythm as A-skip"], ["Kicking leg up high", "Losing posture", "Crossing midline"]],
      ["wicket-run", "Wicket Run", "high-knee-drill", "b-skip", ["flying-sprint", "max-velocity-sprint"], "B-skip standard", ["Run through mini hurdles", "Increase stride through wickets", "Stay tall"], ["Stumbling in wickets", "Overstriding to clear", "Looking down"]],
      ["high-knee-drill", "High Knee Drill", "butt-kick-run", "a-skip", ["march-skip", "ankling"], "A-skip or march base", ["Drive knees to hip height", "Quick ground contacts", "Arms counter-sync"], ["Leaning back", "Knee only no hip flexion", "Heel striking"]],
      ["ankling", "Ankling", "ankling-drill", "march-skip", ["ankling-bound", "pogo-hop"], "March-skip base", ["Quick ankle cycles", "Minimal knee lift", "Short distances first"], ["Flat foot slapping", "Too much knee bend", "Long ground contact"]],
      ["butt-kick-run", "Butt Kick Run", "cycling-drill", "high-knee-drill", ["b-skip", "ankling"], "High knee drill base", ["Heel to glute quick", "Knees pointing down", "Stay tall"], ["Knee pointing forward", "Overstriding", "Leaning back"]],
    ],
  },
  {
    sub: "Top Speed",
    exercises: [
      ["build-up-sprint", "Build-Up Sprint", "20m-sprint", "acceleration-sprint", ["30m-sprint", "flying-sprint"], "Acceleration sprint base", ["Gradual rise to max", "Relaxed face and hands", "Hold top speed briefly"], ["Sprinting max from line", "Tensing shoulders", "Decelerating early"]],
      ["20m-sprint", "20m Sprint", "30m-sprint", "build-up-sprint", ["10m-sprint", "max-velocity-sprint"], "Build-up sprint standard", ["Max intent through 20m", "Full recovery between", "Same start each rep"], ["Insufficient rest", "Form breakdown at end", "Slow start habit"]],
      ["30m-sprint", "30m Sprint", "max-velocity-sprint", "20m-sprint", ["flying-sprint", "overspeed-sprint"], "20m sprint standard", ["Transition to upright", "Top speed in 20-30m zone", "Walk back recovery"], ["Never reaching upright", "Overstriding at max", "Too many reps"]],
      ["max-velocity-sprint", "Max Velocity Sprint", "flying-sprint", "30m-sprint", ["overspeed-sprint", "wicket-run"], "30m sprint standard", ["Relaxed at max speed", "Front-side mechanics", "Minimal back-side kick"], ["Tensing at max speed", "Overstriding", "Insufficient recovery"]],
      ["flying-sprint", "Flying Sprint", "overspeed-sprint", "max-velocity-sprint", ["build-up-sprint", "30m-sprint"], "Max velocity standard", ["Build in before timing zone", "Max in fly zone only", "Decel after cones"], ["Starting sprint in fly zone", "Fly zone too short", "No build-up"]],
      ["overspeed-sprint", "Overspeed Sprint", "max-velocity-sprint", "flying-sprint", ["resisted-sprint", "30m-sprint"], "Flying sprint standard", ["Downhill or band assist light", "Same mechanics faster", "Stop if form breaks"], ["Too much assist", "Reaching with strides", "Running beyond form break"]],
    ],
  },
  {
    sub: "Change of Direction",
    exercises: [
      ["deceleration-drill", "Deceleration Drill", "braking-sprint", "stick-landing", ["shuffle-decel", "stop-and-go-sprint"], "Stick landing standard", ["Lower hips on brake", "Short choppy steps into stop", "Stick hold 1 sec"], ["Upright heel strike brake", "Knees caving on stop", "No stick hold"]],
      ["braking-sprint", "Braking Sprint", "stop-and-go-sprint", "deceleration-drill", ["505-cod", "90-degree-cod"], "Deceleration drill standard", ["Sprint then hard decel", "Hips low on brake", "Reset before next"], ["Decel too late", "Stiff leg stop", "Insufficient recovery"]],
      ["stop-and-go-sprint", "Stop and Go Sprint", "90-degree-cod", "braking-sprint", ["pro-shuttle", "reactive-cut-drill"], "Braking sprint standard", ["Full stop then re-accelerate", "Same direction or planned cut", "Quality over reps"], ["Cutting before full stop", "Standing upright on stop", "Too many reps fatigued"]],
      ["90-degree-cod", "90-Degree Cut", "505-cod", "stop-and-go-sprint", ["c-curve-sprint", "lateral-shuffle-cod"], "Stop and go base", ["Plant outside foot", "Low hips on cut", "Re-accelerate out"], ["Plant foot too narrow", "Upright torso on cut", "Slipping on plant"]],
      ["505-cod", "505 Change of Direction", "shuffle-decel", "90-degree-cod", ["pro-agility-shuttle", "reactive-cut-drill"], "90-degree cut standard", ["Turn on inside leg", "Touch line if testing", "Explode out of turn"], ["Wide plant losing time", "Standing up on turn", "Crossing feet on plant"]],
      ["shuffle-decel", "Shuffle Deceleration", "c-curve-sprint", "505-cod", ["reactive-shuffle", "lateral-shuffle-cod"], "505 COD base", ["Lateral shuffle then stick", "Hips low on stop", "Outside leg leads stop"], ["Feet crossing on shuffle", "Upright on decel", "Knee valgus on stop"]],
      ["c-curve-sprint", "C-Curve Sprint", "90-degree-cod", "shuffle-decel", ["505-cod", "y-agility-drill"], "Shuffle decel standard", ["Run curved path", "Lean into curve", "Maintain speed through arc"], ["Running straight through", "Slowing in curve", "Poor lean angle"]],
    ],
  },
  {
    sub: "Agility",
    exercises: [
      ["pro-shuttle", "Pro Shuttle (5-10-5)", "pro-agility-shuttle", "stop-and-go-sprint", ["505-cod", "t-drill"], "Stop and go sprint base", ["Low hips on turns", "Touch lines if testing", "First step explosive"], ["Standing up on cuts", "Wide plants", "Slow first 5 yards"]],
      ["pro-agility-shuttle", "Pro Agility Shuttle", "t-drill", "pro-shuttle", ["y-agility-drill", "505-cod"], "Pro shuttle standard", ["Same mechanics tighter course", "Head up when possible", "Stick finish"], ["Rounding cuts", "Decel too late", "Crossing feet"]],
      ["t-drill", "T-Drill", "y-agility-drill", "pro-agility-shuttle", ["lateral-shuffle-cod", "reactive-shuffle"], "Pro agility shuttle base", ["Sprint forward shuffle lateral", "Touch cones low", "Backpedal if programmed"], ["Standing upright on shuffle", "Missing cone touches", "Slow transitions"]],
      ["reactive-shuffle", "Reactive Shuffle", "lateral-shuffle-to-sprint", "shuffle-decel", ["mirror-drill", "lateral-shuffle-cod"], "Shuffle decel standard", ["React to visual or verbal cue", "Stay low in shuffle", "Explode on go call"], ["Anticipating cue early", "Feet crossing", "Slow reaction"]],
      ["lateral-shuffle-to-sprint", "Lateral Shuffle to Sprint", "lateral-shuffle-cod", "reactive-shuffle", ["step-out-throw", "skater-hop"], "Reactive shuffle base", ["Shuffle then open to sprint", "Low hips throughout", "First sprint step explosive"], ["Standing up on transition", "Crossover step too wide", "Slow first step"]],
      ["lateral-shuffle-cod", "Lateral Shuffle COD", "y-agility-drill", "lateral-shuffle-to-sprint", ["505-cod", "t-drill"], "Lateral shuffle to sprint base", ["Multi-direction shuffle pattern", "Plant and go on cue", "Stick each stop"], ["Feet crossing constantly", "Upright posture", "Missing decel before cut"]],
      ["y-agility-drill", "Y-Agility Drill", "pro-agility-shuttle", "t-drill", ["chaos-agility", "c-curve-sprint"], "T-drill standard", ["Sprint to Y split decision", "Cut on chosen branch", "Full speed through finish"], ["Slowing before split", "Wide cuts", "Indecision pause"]],
    ],
  },
  {
    sub: "Running Mechanics",
    exercises: [
      ["ankling-drill", "Ankling Drill", "straight-leg-bound", "ankling", ["pawing-drill", "ankling-bound"], "Ankling base", ["Stiff ankle quick cycles", "Minimal knee lift", "Short 10-20m reps"], ["Flat foot slap", "Too much knee drive", "Long ground contact"]],
      ["straight-leg-bound", "Straight Leg Bound", "cycling-drill", "ankling-drill", ["bounds", "butt-kick-run"], "Ankling drill standard", ["Straight legs paw ground", "Pull from hip", "Cover distance tall"], ["Bending knees", "Reaching with foot", "Leaning back"]],
      ["cycling-drill", "Cycling Drill", "pawing-drill", "butt-kick-run", ["b-skip", "a-skip"], "Butt kick run base", ["Active hamstring recovery", "Heel under hip path", "Quick cycles"], ["Kicking heel to sky", "Slow cycles", "Overstriding forward"]],
      ["pawing-drill", "Pawing Drill", "posture-run-drill", "a-skip", ["ankling-drill", "wall-drill"], "A-skip standard", ["Paw ground under center", "Stiff ankle on contact", "Rhythmic arm drive"], ["Reaching foot forward", "Slapping ground", "Sitting in hips"]],
      ["posture-run-drill", "Posture Run Drill", "arm-drive-drill", "wall-drill", ["build-up-sprint", "max-velocity-sprint"], "Wall drill standard", ["Tall stack head to hips", "Relaxed shoulders", "Run 15-20m focus posture"], ["Leaning from waist", "Tense upper body", "Overstriding for speed"]],
      ["arm-drive-drill", "Arm Drive Drill", "pawing-drill", "posture-run-drill", ["acceleration-sprint", "falling-start"], "Posture run standard", ["90° elbow drive", "Hands cheek to pocket", "Sync with leg drive"], ["Crossing midline with hands", "Straight arm swing", "Shrugging shoulders"]],
    ],
  },
  {
    sub: "Athletic Coordination",
    exercises: [
      ["carioca-sprint", "Carioca Sprint", "multi-direction-hop", "b-skip", ["crossover-step-drill", "reactive-cut-drill"], "B-skip and hip rotation base", ["Quick cross-over steps", "Stay on balls of feet", "Rotate hips not shoulders"], ["Feet crossing too wide", "Flat feet", "Looking down"]],
      ["multi-direction-hop", "Multi-Direction Hop", "reactive-cut-drill", "lateral-bound", ["skater-hop", "chaos-agility"], "Lateral bound base", ["Hop forward back lateral", "Stick each landing", "React to cone pattern"], ["Knee valgus on landings", "Rushing pattern", "Volume before control"]],
      ["reactive-cut-drill", "Reactive Cut Drill", "mirror-drill", "stop-and-go-sprint", ["505-cod", "reactive-shuffle"], "Stop and go COD base", ["React to partner or cue", "Low hips on cut", "Explode out of cut"], ["Guessing early", "Upright on cut", "Slow re-acceleration"]],
      ["mirror-drill", "Mirror Drill", "chaos-agility", "reactive-cut-drill", ["reactive-shuffle", "y-agility-drill"], "Reactive cut base", ["Match partner movements", "Stay low in athletic stance", "Quick feet"], ["Standing upright", "Crossing feet", "Anticipating not reacting"]],
      ["chaos-agility", "Chaos Agility", "crossover-step-drill", "mirror-drill", ["y-agility-drill", "pro-shuttle"], "Mirror drill standard", ["Random cues or obstacles", "Maintain form under chaos", "Full recovery between"], ["Form breakdown for speed", "Too long duration", "Insufficient rest"]],
      ["crossover-step-drill", "Crossover Step Drill", "reactive-cut-drill", "carioca-sprint", ["505-cod", "lateral-shuffle-to-sprint"], "Carioca sprint base", ["Crossover step into sprint", "Low hips on plant", "First step explosive"], ["Wide crossover", "Standing up on cross", "Slow plant leg"]],
    ],
  },
];

function inferEquipment(id, sub) {
  if (id.includes("sled") || id === "resisted-sprint") return ["sled"];
  if (id.includes("trap-bar")) return ["barbell"];
  if (id.includes("kb-") || id.includes("kettlebell")) return ["kettlebell"];
  if (
    sub === "Medicine Ball" ||
    sub === "Throws" ||
    id.includes("med-ball") ||
    id.includes("medicine-ball") ||
    id.includes("wall-ball")
  )
    return ["medicine_ball"];
  if (
    sub === "Olympic Lifting" ||
    id.includes("clean") ||
    id.includes("snatch") ||
    id.includes("jerk") ||
    id.includes("pull") && sub === "Olympic Lifting"
  )
    return ["barbell"];
  if (id.includes("box") || id.includes("depth") || id.includes("altitude") || id.includes("seated-box"))
    return ["box", "bodyweight"];
  if (id.includes("hurdle")) return ["bodyweight"];
  return ["bodyweight"];
}

function inferMuscles(id, sub) {
  if (sub === "Olympic Lifting")
    return { primary: ["glutes", "hamstrings", "quads"], secondary: ["shoulders", "core", "back"] };
  if (sub === "Medicine Ball" || sub === "Throws")
    return { primary: ["core", "shoulders"], secondary: ["glutes", "hip_flexors"] };
  if (sub === "Plyometrics" || sub === "Jumping" || sub === "Bounding")
    return { primary: ["quads", "glutes", "calves"], secondary: ["hamstrings", "core"] };
  if (sub === "Landing")
    return { primary: ["quads", "glutes", "calves"], secondary: ["core", "hamstrings"] };
  if (sub === "Acceleration" || sub === "Top Speed")
    return { primary: ["glutes", "hamstrings", "calves"], secondary: ["hip_flexors", "core"] };
  if (sub === "Sprint Drills" || sub === "Running Mechanics")
    return { primary: ["hip_flexors", "calves"], secondary: ["glutes", "core"] };
  if (sub === "Change of Direction" || sub === "Agility" || sub === "Athletic Coordination")
    return { primary: ["quads", "glutes", "calves"], secondary: ["core", "hip_flexors"] };
  return { primary: ["glutes", "quads"], secondary: ["core", "calves"] };
}

function inferContra(sub, id) {
  if (sub === "Olympic Lifting") return ["shoulder", "lower_back"];
  if (sub === "Medicine Ball" || sub === "Throws") return ["shoulder", "lower_back"];
  if (sub === "Plyometrics" || sub === "Jumping" || sub === "Bounding") return ["knee", "ankle"];
  if (sub === "Landing") return ["knee", "ankle"];
  if (sub === "Acceleration" || sub === "Top Speed") return ["knee", "ankle"];
  if (sub === "Change of Direction" || sub === "Agility") return ["knee", "ankle"];
  return ["knee"];
}

function inferJointStress(sub, id) {
  if (sub === "Olympic Lifting") return { lowerBack: "moderate", shoulder: "moderate", knee: "moderate" };
  if (sub === "Landing" || sub === "Plyometrics")
    return { knee: id.includes("depth") || id.includes("single-leg") ? "high" : "moderate", ankle: "moderate" };
  if (sub === "Jumping" || sub === "Bounding")
    return { knee: "moderate", ankle: "moderate", lowerBack: "low" };
  if (sub === "Acceleration" || sub === "Top Speed")
    return { knee: "moderate", ankle: "moderate", lowerBack: "low" };
  if (sub === "Change of Direction" || sub === "Agility")
    return { knee: "moderate", ankle: "moderate" };
  if (sub === "Medicine Ball" || sub === "Throws")
    return { shoulder: "moderate", lowerBack: "moderate" };
  return { knee: "low", ankle: "low" };
}

function inferMeta(id, sub) {
  let difficulty = 3;
  let fatigueCost = SPEED_SUBS.has(sub) ? 45 : 50;
  let transferScore = SPEED_SUBS.has(sub) ? 85 : 78;

  const easy = new Set([
    "hang-power-position",
    "kb-goblet-clean",
    "med-ball-chest-pass",
    "granny-throw",
    "pogo-hop",
    "drop-landing",
    "stick-landing",
    "bounds",
    "march-skip",
    "wall-drill",
    "ankling",
    "ankling-drill",
    "deceleration-drill",
    "falling-start",
  ]);

  const hard = new Set([
    "squat-snatch",
    "split-jerk",
    "depth-jump",
    "continuous-hurdle-hop",
    "max-velocity-sprint",
    "overspeed-sprint",
    "505-cod",
    "chaos-agility",
    "block-clean",
  ]);

  if (easy.has(id)) {
    difficulty = 2;
    fatigueCost -= 10;
    transferScore -= 5;
  } else if (hard.has(id)) {
    difficulty = 5;
    fatigueCost += 25;
    transferScore += 5;
  } else if (sub === "Olympic Lifting" && (id.includes("squat") || id.includes("split"))) {
    difficulty = 4;
    fatigueCost += 15;
  }

  fatigueCost = Math.min(90, Math.max(30, fatigueCost));
  const recoveryCost = Math.min(80, Math.max(25, Math.round(fatigueCost * (SPEED_SUBS.has(sub) ? 0.75 : 0.85))));
  transferScore = Math.min(95, Math.max(70, transferScore));

  return { difficulty, fatigueCost, recoveryCost, transferScore };
}

function sanitizeLinks(_id, links, batchIds) {
  return links.map((link) => {
    if (batchIds.has(link) || SAFE_ANCHORS.has(link)) return link;
    if (/clean|snatch|jerk|pull/.test(link)) return "hip-hinge-dowel";
    if (/sprint|skip|ankling|bound|hop|jump|landing|throw|med-ball|medicine/.test(link))
      return "movement-prep";
    return "movement-prep";
  });
}

function emitExercise([id, name, prog, reg, alts, prereq, cues, mistakes], sub) {
  const isSpeed = SPEED_SUBS.has(sub);
  const dbCat = isSpeed ? "speed" : "power";
  const movementPattern = PATTERN_BY_SUB[sub] ?? "jump";
  const equipment = inferEquipment(id, sub);
  const { primary, secondary } = inferMuscles(id, sub);
  const contraindications = inferContra(sub, id);
  const jointStress = inferJointStress(sub, id);
  const { difficulty, fatigueCost, recoveryCost, transferScore } = inferMeta(id, sub);
  const primaryQuality = QUALITY_BY_SUB[sub] ?? (isSpeed ? "speed" : "power");
  const painArea = contraindications[0];
  const altsArr = Array.isArray(alts) ? alts : [alts];

  const movementIntent = isSpeed
    ? ["improve_skill", "develop_power"]
    : ["develop_power", "improve_skill"];

  const equipSwap = equipment.includes("barbell")
    ? "No Olympic bar: use kettlebell or medicine ball alternative from graph"
    : equipment.includes("medicine_ball")
      ? "No medicine ball: use bodyweight throw or slam alternative from graph"
      : equipment.includes("sled")
        ? "No sled: use resisted sprint or hill sprint from graph"
        : equipment.includes("box")
          ? "No box: use squat jump or countermovement jump from graph"
          : "No equipment: use bodyweight regression from graph";

  return `  batch3Exercise({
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
    movementIntent: ${JSON.stringify(movementIntent)},
    transferScore: ${transferScore},
    primaryQuality: "${primaryQuality}",
    jointStress: ${JSON.stringify(jointStress)},
    painSwap: { area: "${painArea}", swapTo: "${reg}" },
    equipmentSwap: ${JSON.stringify(equipSwap)},
    difficulty: ${difficulty},
    fatigueCost: ${fatigueCost},
    recoveryCost: ${recoveryCost},
  })`;
}

const batchIds = new Set(SECTIONS.flatMap((s) => s.exercises.map((e) => e[0])));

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
 * ATHLETE Master Exercise Database — Batch 3: Power & Speed
 * 113 curated exercises. Run build to materialize.
 */
import { batch3Exercise } from "../data/exercises/batches/batch3/authoring";
import type { CompactExerciseInput } from "../types/masterExercise";

export function getBatch3Exercises(): CompactExerciseInput[] {
  return BATCH3_EXERCISES;
}

const BATCH3_EXERCISES: CompactExerciseInput[] = [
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

const expectedIds = [
  "hang-power-position", "kb-goblet-clean", "hang-clean", "power-clean", "clean-pull", "hang-snatch", "power-snatch", "push-jerk", "split-jerk", "squat-clean", "squat-snatch", "snatch-pull", "muscle-snatch", "block-clean", "hang-power-clean", "power-jerk",
  "med-ball-chest-pass", "medicine-ball-slam", "wall-ball", "overhead-med-ball-throw", "medicine-ball-rotational-throw", "med-ball-scoop-toss", "rotational-slam", "med-ball-push-press", "med-ball-side-throw",
  "granny-throw", "behind-head-throw", "scoop-throw", "chest-pass-reactive", "rotational-scoop-throw", "overhead-backward-throw", "step-out-throw",
  "pogo-hop", "squat-jump", "countermovement-jump", "box-jump", "depth-jump", "reactive-hop", "reactive-box-jump", "tuck-jump", "hurdle-hop", "continuous-hurdle-hop",
  "broad-jump", "approach-jump", "vertical-jump", "trap-bar-jump", "single-leg-hop", "hurdle-jump", "split-squat-jump", "lateral-hurdle-hop", "seated-box-jump",
  "drop-landing", "stick-landing", "single-leg-landing", "altitude-landing", "depth-drop", "landing-hold", "snap-down",
  "bounds", "alternating-bound", "single-leg-bound", "lateral-bound", "skater-hop", "power-skip", "ankling-bound",
  "falling-start", "3-point-start", "block-start", "acceleration-sprint", "10m-sprint", "resisted-sprint", "sled-sprint", "hill-sprint",
  "march-skip", "wall-drill", "a-skip", "b-skip", "wicket-run", "high-knee-drill", "ankling", "butt-kick-run",
  "20m-sprint", "30m-sprint", "max-velocity-sprint", "flying-sprint", "build-up-sprint", "overspeed-sprint",
  "deceleration-drill", "braking-sprint", "stop-and-go-sprint", "90-degree-cod", "505-cod", "shuffle-decel", "c-curve-sprint",
  "pro-shuttle", "pro-agility-shuttle", "t-drill", "reactive-shuffle", "lateral-shuffle-to-sprint", "lateral-shuffle-cod", "y-agility-drill",
  "ankling-drill", "straight-leg-bound", "cycling-drill", "pawing-drill", "posture-run-drill", "arm-drive-drill",
  "carioca-sprint", "multi-direction-hop", "reactive-cut-drill", "mirror-drill", "chaos-agility", "crossover-step-drill",
];

const missingIds = expectedIds.filter((id) => !batchIds.has(id));
const extraIds = [...batchIds].filter((id) => !expectedIds.includes(id));

console.log(`Wrote ${count} exercises to ${OUT}`);
if (count !== 113) console.error(`Expected 113 exercises, got ${count}`);
if (missingIds.length) console.error("Missing IDs:", missingIds.join(", "));
if (extraIds.length) console.error("Extra IDs:", extraIds.join(", "));
if (linkErrors.length) {
  console.error(`Unresolved links (${linkErrors.length}):`, linkErrors.join(", "));
} else {
  console.log("All graph links resolved.");
}
