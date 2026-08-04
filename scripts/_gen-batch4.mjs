/**
 * Generates scripts/batch4-core-conditioning-catalog.ts (110 exercises).
 * Run: node scripts/_gen-batch4.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "batch4-core-conditioning-catalog.ts");

const SAFE_ANCHORS = new Set([
  "movement-prep",
  "dead-bug",
  "plank",
  "goblet-squat",
  "hip-hinge-dowel",
  "bird-dog",
  "ankle-cars",
  "calf-stretch",
  "deep-squat-hold",
  "atg-split-squat",
  "romanian-deadlift",
  "glute-bridge",
  "band-pull-apart",
  "sit-to-stand",
  "wall-sit",
  "zone2-run",
  "t-spine-rotation",
  "cat-cow",
  "pallof-press",
  "farmer-carry",
  "rower-zone2",
  "assault-bike-zone2",
  "build-up-sprint",
  "10m-sprint",
  "hill-sprint",
  "medicine-ball-rotational-throw",
  "wall-slide",
  "face-pull",
]);

const CONDITIONING_SUBS = new Set([
  "Conditioning",
  "Bike",
  "Row",
  "Ski",
  "Sled",
  "Farmer Carry",
  "Intervals",
  "Tempo",
  "Zone 2",
]);

const ROBUSTNESS_SUBS = new Set([
  "Robustness",
  "ATG",
  "Tendon",
  "Foot",
  "Ankle",
  "Calf",
  "Achilles",
  "Hip Flexor",
  "Hamstrings",
  "VMO",
  "Posterior Chain",
]);

const PATTERN_BY_SUB = {
  Core: "brace",
  Carry: "carry",
  Rotation: "rotate",
  "Anti-Rotation": "anti_rotate",
  "Anti-Extension": "anti_extension",
  "Anti-Lateral Flexion": "anti_lateral_flexion",
  Conditioning: "locomotion",
  Bike: "locomotion",
  Row: "locomotion",
  Ski: "locomotion",
  Sled: "carry",
  "Farmer Carry": "carry",
  Intervals: "sprint",
  Tempo: "locomotion",
  "Zone 2": "locomotion",
  Robustness: "mobility",
  ATG: "squat",
  Tendon: "squat",
  Foot: "mobility",
  Ankle: "mobility",
  Calf: "mobility",
  Achilles: "mobility",
  "Hip Flexor": "mobility",
  Hamstrings: "hinge",
  VMO: "squat",
  "Posterior Chain": "hinge",
};

const QUALITY_BY_SUB = {
  Core: "stability",
  Carry: "strength",
  Rotation: "stability",
  "Anti-Rotation": "stability",
  "Anti-Extension": "stability",
  "Anti-Lateral Flexion": "stability",
  Conditioning: "endurance",
  Bike: "endurance",
  Row: "endurance",
  Ski: "endurance",
  Sled: "strength",
  "Farmer Carry": "strength",
  Intervals: "speed",
  Tempo: "endurance",
  "Zone 2": "endurance",
  Robustness: "robustness",
  ATG: "robustness",
  Tendon: "robustness",
  Foot: "robustness",
  Ankle: "robustness",
  Calf: "robustness",
  Achilles: "robustness",
  "Hip Flexor": "robustness",
  Hamstrings: "robustness",
  VMO: "robustness",
  "Posterior Chain": "strength",
};

/** @type {Array<{sub:string, exercises:Array<[string,string,string,string,string[],string,string[],string[]]>}>} */
const SECTIONS = [
  {
    sub: "Core",
    exercises: [
      ["supine-dead-bug", "Supine Dead Bug", "dead-bug", "movement-prep", ["bird-dog", "dead-bug"], "Pain-free supine position", ["Low back flat to floor", "Opposite arm and leg only", "Exhale as limbs extend"], ["Arching lumbar off floor", "Same-side arm and leg", "Rushing reps without breath"]],
      ["dead-bug", "Dead Bug", "plank", "supine-dead-bug", ["supine-dead-bug", "bird-dog"], "Supine dead bug standard", ["Ribs down before moving", "Slow controlled reach", "Return without losing position"], ["Lower back peeling up", "Holding breath entire set", "Bending knees too shallow"]],
      ["plank", "Plank", "rkc-plank", "dead-bug", ["incline-plank", "dead-bug"], "Dead bug anti-extension base", ["Elbows under shoulders", "Glutes and quads engaged", "Ribs stacked over pelvis"], ["Hips sagging or piking", "Holding breath", "Shoulders shrugging to ears"]],
      ["rkc-plank", "RKC Plank", "hollow-hold", "plank", ["plank", "anti-rotation-hold"], "Standard plank hold", ["Pull elbows to toes", "Posterior pelvic tilt", "Max tension 10-20 sec"], ["Relaxing glutes", "Holding too long with poor form", "Breath holding throughout"]],
      ["hollow-hold", "Hollow Hold", "bear-crawl", "rkc-plank", ["tuck-hold", "plank"], "RKC plank proficiency", ["Low back pressed down", "Ribs down chin tucked", "Arms and legs long and low"], ["Arching off floor", "Legs too high", "Neck cranked up"]],
      ["bear-crawl", "Bear Crawl", "overhead-carry", "hollow-hold", ["quadruped-rotation", "dead-bug"], "Hollow hold and quadruped base", ["Knees hover one inch", "Opposite hand-foot rhythm", "Quiet controlled steps"], ["Hips bouncing side to side", "Knees too high", "Looking up collapsing neck"]],
    ],
  },
  {
    sub: "Carry",
    exercises: [
      ["rack-march", "Rack March", "suitcase-carry", "goblet-squat", ["front-rack-carry", "farmer-carry"], "Goblet squat and front rack awareness", ["Elbows high bell at sternum", "Tall posture each step", "Full foot contact"], ["Bell drifting off chest", "Leaning back", "Short choppy steps"]],
      ["suitcase-carry", "Suitcase Carry", "cross-body-carry", "rack-march", ["farmer-carry", "front-rack-carry"], "Rack march standard", ["Shoulders level", "Resist lateral lean", "Walk smooth straight line"], ["Hiking shoulder to ear", "Leaning toward load", "Rushing steps"]],
      ["cross-body-carry", "Cross-Body Carry", "front-rack-carry", "suitcase-carry", ["suitcase-carry", "sandbag-carry"], "Suitcase carry standard", ["Load across body at hip", "Hips stay square", "Controlled stride length"], ["Rotating torso into load", "Crossing feet", "Grip failing before posture"]],
      ["front-rack-carry", "Front Rack Carry", "overhead-carry", "cross-body-carry", ["rack-march", "trap-bar-carry"], "Cross-body carry standard", ["Elbows up ribs down", "Brace before each step", "Eyes forward"], ["Elbows dropping", "Hyperextending lumbar", "Running with load"]],
      ["overhead-carry", "Overhead Carry", "yoke-carry", "front-rack-carry", ["overhead-carry", "farmer-carry"], "Front rack carry standard", ["Lockout stacked over mid-foot", "Ribs down glutes on", "Short controlled steps"], ["Ribs flaring", "Arms drifting forward", "Walking too fast early"]],
    ],
  },
  {
    sub: "Rotation",
    exercises: [
      ["cat-cow", "Cat-Cow", "quadruped-rotation", "movement-prep", ["bird-dog", "t-spine-rotation"], "Quadruped tolerance", ["Initiate from pelvis", "Slow segmental motion", "Full easy breaths each cycle"], ["Only moving neck", "Collapsing mid-back", "Rushing reps"]],
      ["quadruped-rotation", "Quadruped Rotation", "bird-dog", "cat-cow", ["cat-cow", "half-kneeling-chop"], "Cat-cow proficiency", ["Hand behind head", "Rotate through thoracic spine", "Hips quiet and level"], ["Hips shifting with rotation", "Lumbar doing the work", "Fast uncontrolled reps"]],
      ["bird-dog", "Bird Dog", "half-kneeling-chop", "quadruped-rotation", ["dead-bug", "quadruped-rotation"], "Quadruped rotation standard", ["Reach long opposite limbs", "Level hips and shoulders", "Pause 2 sec each rep"], ["Rotating open through lumbar", "Hips hiking", "Rushing without pause"]],
      ["half-kneeling-chop", "Half-Kneeling Chop", "landmine-rotation", "bird-dog", ["pallof-press", "band-pallof-press"], "Bird dog and anti-rotation base", ["Front shin vertical", "Rotate from hips and thoracic", "Control return eccentric"], ["Arching through lumbar", "Arms-only chop", "Knees caving on front leg"]],
      ["landmine-rotation", "Landmine Rotation", "medicine-ball-rotational-throw", "half-kneeling-chop", ["landmine-anti-rotation", "half-kneeling-chop"], "Half-kneeling chop standard", ["Pivot feet as needed", "Power from hips not spine", "Bar path stays close"], ["Spine twisting under load", "Arms pulling bar", "Feet glued when pivot needed"]],
    ],
  },
  {
    sub: "Anti-Rotation",
    exercises: [
      ["band-pallof-press", "Band Pallof Press", "anti-rotation-hold", "dead-bug", ["pallof-press", "plank"], "Dead bug anti-rotation base", ["Band at chest height", "Press straight out from sternum", "Resist rotation through hips"], ["Rotating toward band", "Shrugging shoulders", "Feet too narrow"]],
      ["anti-rotation-hold", "Anti-Rotation Hold", "pallof-press", "band-pallof-press", ["band-pallof-press", "plank"], "Band pallof press standard", ["Hold press position 20-30 sec", "Glutes engaged ribs down", "Breathe steady through hold"], ["Letting band pull into rotation", "Holding breath", "Hips shifting sideways"]],
      ["pallof-press", "Pallof Press", "pallof-walkout", "anti-rotation-hold", ["band-pallof-press", "landmine-anti-rotation"], "Anti-rotation hold standard", ["Cable or band at chest", "Press and return with control", "Feet hip-width stable"], ["Using arms not core", "Standing too narrow", "Rotating on return"]],
      ["pallof-walkout", "Pallof Walkout", "landmine-anti-rotation", "pallof-press", ["pallof-press", "farmer-carry"], "Pallof press standard", ["Small steps maintaining stack", "Band tension constant", "Stop when form breaks"], ["Steps too long losing position", "Shrugging on walkout", "Rushing steps"]],
      ["landmine-anti-rotation", "Landmine Anti-Rotation", "landmine-rotation", "pallof-walkout", ["pallof-press", "half-kneeling-chop"], "Pallof walkout standard", ["Press bar to extension", "Resist bar pulling you open", "Hips and ribs square"], ["Rotating with the bar", "Overarching to resist", "Stance too narrow"]],
    ],
  },
  {
    sub: "Anti-Extension",
    exercises: [
      ["tuck-hold", "Tuck Hold", "incline-plank", "dead-bug", ["hollow-hold", "plank"], "Dead bug anti-extension base", ["Low back flat", "Knees tucked toward chest", "Ribs down chin tucked"], ["Arching off floor", "Pulling neck forward", "Holding breath entire set"]],
      ["incline-plank", "Incline Plank", "stir-the-pot", "tuck-hold", ["plank", "tuck-hold"], "Tuck hold standard", ["Hands on bench or box", "Straight line ear to ankle", "Glutes and quads on"], ["Hips sagging at incline", "Bench too low too soon", "Shoulders shrugging"]],
      ["stir-the-pot", "Stir the Pot", "barbell-rollout", "incline-plank", ["plank", "incline-plank"], "Incline plank standard", ["Forearms on ball or sliders", "Small controlled circles", "Hips stay stacked"], ["Hips shifting side to side", "Circles too large", "Losing plank position"]],
      ["barbell-rollout", "Barbell Rollout", "standing-rollout", "stir-the-pot", ["plank", "stir-the-pot"], "Stir the pot standard", ["Roll out only as far as stack holds", "Glutes engaged throughout", "Pull back with lats and abs"], ["Leading with hips sagging", "Rolling too far early", "Bending arms on rollout"]],
      ["standing-rollout", "Standing Rollout", "barbell-rollout", "barbell-rollout", ["barbell-rollout", "hollow-hold"], "Barbell rollout standard", ["Small range first", "Full body line maintained", "Control eccentric return"], ["Hips diving forward", "Rolling from low back", "Too much range before control"]],
    ],
  },
  {
    sub: "Anti-Lateral Flexion",
    exercises: [
      ["knee-side-plank", "Knee Side Plank", "side-plank", "dead-bug", ["side-plank", "plank"], "Dead bug and plank base", ["Knees bent stacked", "Hips pushed forward", "Top hand on hip or reach"], ["Hips sagging toward floor", "Rolling forward or back", "Holding breath"]],
      ["side-plank", "Side Plank", "side-plank-hip-lift", "knee-side-plank", ["knee-side-plank", "copenhagen-plank"], "Knee side plank standard", ["Elbow under shoulder", "Straight line ear to ankle", "Glute med engaged"], ["Hips dropping", "Shoulder collapsing", "Rotating into back"]],
      ["side-plank-hip-lift", "Side Plank Hip Lift", "copenhagen-plank", "side-plank", ["side-plank", "oblique-squeeze"], "Side plank standard", ["Lower hips with control", "Drive hips up to neutral", "Feet stacked or staggered"], ["Bouncing hips", "Rotating trunk", "Short range of motion"]],
      ["copenhagen-plank", "Copenhagen Plank", "oblique-squeeze", "side-plank-hip-lift", ["copenhagen-adduction", "side-plank"], "Side plank hip lift standard", ["Top leg on bench", "Hips level and lifted", "Adductor drives hold"], ["Hips dropping below neutral", "Top hip rolling back", "Holding breath"]],
      ["oblique-squeeze", "Oblique Squeeze", "copenhagen-plank", "copenhagen-plank", ["side-plank-hip-lift", "pallof-press"], "Copenhagen plank standard", ["Side-lying ribs down", "Lift both legs slightly", "Squeeze obliques 2-3 sec"], ["Rolling into extension", "Pulling with hip flexor", "Neck tension"]],
    ],
  },
  {
    sub: "Conditioning",
    exercises: [
      ["mixed-modal-conditioning", "Mixed-Modal Conditioning", "circuit-farmer-walk", "zone2-run", ["hyrox-simulation", "rower-zone2"], "Zone 2 aerobic base", ["Rotate stations with purpose", "Maintain form under fatigue", "Pace first sessions conservatively"], ["Going maximal day one", "Skipping warm-up transitions", "Poor movement quality late"]],
      ["circuit-farmer-walk", "Circuit Farmer Walk", "hyrox-simulation", "mixed-modal-conditioning", ["farmer-carry", "mixed-modal-conditioning"], "Mixed-modal conditioning base", ["Farmer carry between stations", "Grip and posture priority", "Rest as programmed"], ["Shrugging under fatigue", "Dropping loads unsafely", "Running with farmer handles"]],
      ["hyrox-simulation", "Hyrox Simulation", "ruck-march", "circuit-farmer-walk", ["mixed-modal-conditioning", "sled-march"], "Circuit farmer walk standard", ["Run-ski-sled-carry sequence", "Pace transitions deliberately", "Practice race-order stations"], ["Sprinting every run segment", "Skipping sled or carry", "No transition practice"]],
      ["ruck-march", "Ruck March", "hyrox-simulation", "zone2-run", ["incline-walk-zone2", "farmer-carry"], "Zone 2 walk or run base", ["Pack snug high on back", "Upright posture long strides", "Build load and distance gradually"], ["Pack hanging low", "Leaning forward excessively", "Too much load too soon"]],
    ],
  },
  {
    sub: "Bike",
    exercises: [
      ["bike-zone2", "Bike Zone 2", "assault-bike-zone2", "zone2-run", ["easy-spin-recovery", "rower-zone2"], "Zone 2 run or walk base", ["Steady conversational pace", "Cadence 80-90 rpm", "Stay nasal when possible"], ["Drifting into tempo", "Too low resistance", "Bouncing in saddle"]],
      ["assault-bike-zone2", "Assault Bike Zone 2", "bike-interval", "bike-zone2", ["bike-zone2", "assault-bike-interval"], "Bike zone 2 standard", ["Smooth pedal stroke", "Moderate fan resistance", "Hold steady output 20+ min"], ["Grip death on handles", "Spiking watts every minute", "Hunched shoulders"]],
      ["bike-interval", "Bike Interval", "assault-bike-interval", "assault-bike-zone2", ["bike-zone2", "sprint-interval-30-30"], "Assault bike zone 2 base", ["Hard intervals full recovery", "Same cadence each rep", "Track watts or RPM"], ["Insufficient rest between", "Form breaking at end", "Starting too aggressive"]],
      ["assault-bike-interval", "Assault Bike Interval", "assault-bike-interval", "bike-interval", ["assault-bike-zone2", "sprint-interval-20s"], "Bike interval standard", ["Max sustainable effort intervals", "Full passive recovery", "Drive with legs not arms"], ["Pulling handles excessively", "Cutting rest short", "Puking pace on rep one"]],
    ],
  },
  {
    sub: "Row",
    exercises: [
      ["rower-zone2", "Rower Zone 2", "rower-interval", "zone2-run", ["bike-zone2", "ski-erg-zone2"], "Zone 2 aerobic base", ["Damper 4-6 for steady work", "1:2 drive-recovery ratio", "Legs-core-arms sequence"], ["Arms pulling early", "Hunched upper back", "Rushing recovery"]],
      ["rower-interval", "Rower Interval", "row-500m-repeat", "rower-zone2", ["rower-zone2", "row-2k-test"], "Rower zone 2 standard", ["Hard strokes then full rest", "Same split each interval", "Explode with legs first"], ["Shortening stroke under fatigue", "Insufficient rest", "Grip failing before legs"]],
      ["row-500m-repeat", "Row 500m Repeat", "row-2k-test", "rower-interval", ["rower-interval", "tempo-run"], "Rower interval standard", ["Negative split when possible", "Strong catch posture", "Full rest between 500s"], ["Sprinting first 100m", "Rounding lumbar each stroke", "Rushing back on slide"]],
      ["row-2k-test", "Row 2k Test", "row-500m-repeat", "row-500m-repeat", ["row-500m-repeat", "hyrox-simulation"], "500m repeat standard", ["Even split strategy", "Build through middle 1000m", "Final 250m controlled sprint"], ["Going out too hard", "Grip failing at 1500m", "Skipping warm-up"]],
    ],
  },
  {
    sub: "Ski",
    exercises: [
      ["ski-erg-zone2", "Ski Erg Zone 2", "ski-erg-interval", "rower-zone2", ["bike-zone2", "ski-erg-tempo"], "Rower or bike zone 2 base", ["Hinge and extend rhythmically", "Arms finish at pockets", "Steady damper setting"], ["Arms-only pulling", "Overextending lumbar", "Standing too upright"]],
      ["ski-erg-interval", "Ski Erg Interval", "ski-erg-tempo", "ski-erg-zone2", ["ski-erg-zone2", "rower-interval"], "Ski erg zone 2 standard", ["Powerful hip hinge each pull", "Full recovery between reps", "Same stroke length each rep"], ["Pulling with arms only", "Cutting rest periods", "Rounded upper back"]],
      ["ski-erg-tempo", "Ski Erg Tempo", "ski-erg-interval", "ski-erg-interval", ["ski-erg-zone2", "tempo-run"], "Ski erg interval standard", ["Sustained threshold pace", "Breathing rhythm steady", "Hinge depth consistent"], ["Going anaerobic too early", "Shortening stroke under fatigue", "Grip over-gripping handles"]],
    ],
  },
  {
    sub: "Sled",
    exercises: [
      ["sled-march", "Sled March", "backward-sled-drag", "farmer-carry", ["forward-sled-drag", "prowler-push"], "Farmer carry or march base", ["Low hips drive through balls of feet", "Short powerful steps", "Hands high on handles"], ["Rounding upper back", "Heels dragging", "Too much load early"]],
      ["backward-sled-drag", "Backward Sled Drag", "forward-sled-drag", "sled-march", ["sled-march", "prowler-push"], "Sled march standard", ["Walk backward chest tall", "Push through whole foot", "Keep straps taut"], ["Looking down losing posture", "Short choppy steps only", "Letting sled overrun you"]],
      ["forward-sled-drag", "Forward Sled Drag", "prowler-push", "backward-sled-drag", ["sled-march", "backward-sled-drag"], "Backward sled drag standard", ["Lean into straps", "Knees track over toes", "Long ground contact push"], ["Upright torso killing drive", "Knees caving inward", "Rope slack between steps"]],
      ["prowler-push", "Prowler Push", "forward-sled-drag", "forward-sled-drag", ["sled-march", "hyrox-simulation"], "Forward sled drag standard", ["Arms extended body angle low", "Drive knees forward", "Full extension each step"], ["Hips too high", "Short rapid steps only", "Head down collapsing spine"]],
    ],
  },
  {
    sub: "Farmer Carry",
    exercises: [
      ["farmer-carry", "Farmer Carry", "trap-bar-carry", "rack-march", ["suitcase-carry", "circuit-farmer-walk"], "Rack march or grip base", ["Tall posture shoulders packed", "Even strides full foot", "Grip firm not death-grip"], ["Shrugging under load", "Leaning to one side", "Running with weights"]],
      ["trap-bar-carry", "Trap Bar Carry", "sandbag-carry", "farmer-carry", ["farmer-carry", "yoke-carry"], "Farmer carry standard", ["Handles at sides stand tall", "Brace before each step", "Control turns"], ["Trap bar hitting calves", "Rushing turns", "Hyperextending on lockout"]],
      ["sandbag-carry", "Sandbag Carry", "yoke-carry", "trap-bar-carry", ["farmer-carry", "cross-body-carry"], "Trap bar carry standard", ["Bear hug or shoulder load", "Hug tight ribs down", "Walk smooth controlled"], ["Sandbag shifting on shoulder", "Leaning away from load", "Grip failing before distance"]],
      ["yoke-carry", "Yoke Carry", "sandbag-carry", "sandbag-carry", ["overhead-carry", "trap-bar-carry"], "Sandbag carry standard", ["Bar sits on traps not neck", "Short quick steps under load", "Eyes forward brace hard"], ["Bar rolling on neck", "Overstriding", "Standing up before unracking"]],
    ],
  },
  {
    sub: "Intervals",
    exercises: [
      ["sprint-interval-30-30", "Sprint Interval 30/30", "sprint-interval-20s", "zone2-run", ["bike-interval", "hill-sprint-interval"], "Zone 2 run base", ["30 sec hard 30 sec easy", "Same pace each hard rep", "Full recovery if programmed"], ["Hard reps fading early", "Jogging rest too fast", "Skipping warm-up"]],
      ["sprint-interval-20s", "Sprint Interval 20s", "hill-sprint-interval", "sprint-interval-30-30", ["10m-sprint", "sprint-interval-30-30"], "30/30 interval standard", ["Max sustainable 20 sec", "Walk or stand recovery", "Quality over rep count"], ["Starting too fast rep one", "Insufficient recovery", "Form breakdown at end"]],
      ["hill-sprint-interval", "Hill Sprint Interval", "run-400m-repeat", "sprint-interval-20s", ["hill-sprint", "sprint-interval-20s"], "Flat sprint interval base", ["Drive knees on incline", "Walk down full recovery", "Same hill each rep"], ["Hill too steep early", "Jogging down recovery", "Overstriding uphill"]],
      ["run-400m-repeat", "Run 400m Repeat", "fartlek-run", "hill-sprint-interval", ["tempo-run", "sprint-interval-20s"], "Hill or flat interval base", ["Even or negative splits", "Tall posture through turn", "Full rest between reps"], ["Going out too fast", "Cutting rest short", "Tight turns wasting energy"]],
      ["fartlek-run", "Fartlek Run", "run-400m-repeat", "run-400m-repeat", ["tempo-run", "zone2-run"], "400m repeat or tempo base", ["Unstructured hard-easy surges", "Use landmarks for picks", "Stay relaxed between surges"], ["Every surge maximal", "No easy segments", "Starting surges too early"]],
    ],
  },
  {
    sub: "Tempo",
    exercises: [
      ["tempo-run", "Tempo Run", "run-800m-tempo", "zone2-run", ["fartlek-run", "build-up-sprint"], "Zone 2 run base", ["Comfortably hard sustained pace", "Breathing rhythmic not gasping", "Flat or gentle rolling route"], ["Starting too fast", "Tempo becoming interval", "Skipping cool-down"]],
      ["run-800m-tempo", "Run 800m Tempo", "tempo-sprint-conditioning", "tempo-run", ["tempo-run", "run-400m-repeat"], "Tempo run standard", ["Hold threshold pace 800m", "Strong posture final 200m", "Jog recovery between reps"], ["First 200m too aggressive", "Standing recovery only", "Form collapsing at end"]],
      ["tempo-sprint-conditioning", "Tempo Sprint Conditioning", "build-up-sprint", "run-800m-tempo", ["tempo-run", "sprint-interval-30-30"], "800m tempo standard", ["Alternate tempo and short sprints", "Full recovery between sprints", "Maintain form under fatigue"], ["Sprints too long", "Insufficient rest", "Dropping tempo pace early"]],
      ["build-up-sprint", "Build-Up Sprint", "tempo-sprint-conditioning", "tempo-run", ["10m-sprint", "zone2-run"], "Tempo run aerobic base", ["Gradual rise to max speed", "Relaxed face and hands", "Hold top speed briefly"], ["Sprinting max from first step", "Tensing shoulders", "Decelerating before programmed distance"]],
    ],
  },
  {
    sub: "Zone 2",
    exercises: [
      ["zone2-run", "Zone 2 Run", "incline-walk-zone2", "recovery-walk", ["easy-spin-recovery", "bike-zone2"], "Pain-free walking base", ["Conversational pace throughout", "Nasal breathing when possible", "Consistent easy effort 30+ min"], ["Drifting into tempo", "Starting too fast", "Skipping warm-up"]],
      ["incline-walk-zone2", "Incline Walk Zone 2", "easy-spin-recovery", "zone2-run", ["recovery-walk", "ruck-march"], "Zone 2 run standard", ["Treadmill 5-12% or hill walk", "Upright posture arms swing", "Steady heart rate zone"], ["Holding rails excessively", "Incline too steep day one", "Speed creeping up"]],
      ["easy-spin-recovery", "Easy Spin Recovery", "recovery-walk", "incline-walk-zone2", ["bike-zone2", "zone2-run"], "Zone 2 incline or run base", ["Very light resistance", "High cadence smooth circles", "Stay truly easy"], ["Adding intervals", "Tension too high", "Gripping handlebars"]],
      ["recovery-walk", "Recovery Walk", "zone2-run", "movement-prep", ["easy-spin-recovery", "incline-walk-zone2"], "Post-session or low readiness", ["Easy nasal pace", "Relaxed shoulders", "20-40 min active recovery"], ["Turning into brisk walk", "Phone posture collapsing", "Skipping after hard sessions"]],
    ],
  },
  {
    sub: "Robustness",
    exercises: [
      ["scap-push-up", "Scap Push-Up", "band-pull-apart", "wall-slide", ["face-pull", "plank"], "Wall slide or plank base", ["Arms straight only scap moves", "Protract and retract fully", "Neck relaxed"], ["Bending elbows", "Hips sagging in plank", "Shrugging on protraction"]],
      ["band-pull-apart", "Band Pull-Apart", "single-leg-balance", "scap-push-up", ["face-pull", "wall-slide"], "Scap push-up standard", ["Pull to sternum level", "Squeeze shoulder blades", "Control return"], ["Shrugging", "Hyperextending lumbar", "Band too heavy"]],
      ["single-leg-balance", "Single-Leg Balance", "single-leg-balance", "band-pull-apart", ["ankle-cars", "short-foot-drill"], "Band pull-apart or foot prep", ["Soft knee glute engaged", "Eyes forward tall posture", "30-60 sec holds each side"], ["Locked knee", "Hip hiking", "Looking down collapsing posture"]],
    ],
  },
  {
    sub: "ATG",
    exercises: [
      ["deep-squat-hold", "Deep Squat Hold", "atg-split-squat", "goblet-squat", ["calf-stretch", "ankle-mobility-wall"], "Goblet squat and ankle mobility", ["Heels down when possible", "Knees track over toes", "Breathe in bottom position"], ["Heels lifting off floor", "Knees caving inward", "Rounding upper back"]],
      ["atg-split-squat", "ATG Split Squat", "loaded-atg-split-squat", "deep-squat-hold", ["deep-squat-hold", "poliquin-step"], "Deep squat hold standard", ["Front shin vertical", "Back knee travels down", "Torso tall ribs down"], ["Front knee over toe pain", "Leaning forward excessively", "Short range above parallel"]],
      ["loaded-atg-split-squat", "Loaded ATG Split Squat", "cyclist-squat", "atg-split-squat", ["atg-split-squat", "goblet-squat"], "ATG split squat standard", ["Load goblet or front rack", "Same depth as bodyweight", "Control eccentric 3 sec"], ["Load before depth earned", "Knee valgus under load", "Bouncing out of bottom"]],
      ["cyclist-squat", "Cyclist Squat", "poliquin-step", "loaded-atg-split-squat", ["atg-split-squat", "deep-squat-hold"], "Loaded ATG split squat standard", ["Heels elevated narrow stance", "Upright torso knees forward", "Full depth with control"], ["Heels not elevated enough", "Falling backward", "Rising onto toes"]],
      ["poliquin-step", "Poliquin Step", "cyclist-squat", "loaded-atg-split-squat", ["atg-split-squat", "step-down"], "Cyclist squat standard", ["Elevated front foot", "Vertical shin on front leg", "Tap back knee lightly"], ["Front knee diving inward", "Pushing off back leg", "Dropping fast through bottom"]],
    ],
  },
  {
    sub: "Tendon",
    exercises: [
      ["patellar-isometric", "Patellar Isometric", "spanish-squat", "wall-sit", ["sit-to-stand", "terminal-knee-extension"], "Wall sit or sit-to-stand base", ["45° knee angle hold", "Heels down quads engaged", "Hold 30-45 sec pain-free"], ["Angle too deep early", "Holding breath", "Pain above 3/10 ignored"]],
      ["spanish-squat", "Spanish Squat", "copenhagen-adduction", "patellar-isometric", ["wall-sit", "patellar-isometric"], "Patellar isometric standard", ["Band behind knees", "Sit back shins vertical", "Hold or slow reps"], ["Band too low on calves", "Rising onto toes", "Too much knee flexion early"]],
      ["copenhagen-adduction", "Copenhagen Adduction", "copenhagen-eccentric", "spanish-squat", ["copenhagen-plank", "side-plank"], "Side plank adductor base", ["Top leg on bench", "Lift hips level", "Squeeze adductors at top"], ["Hips dropping", "Top hip rolling open", "Painful groin forcing"]],
      ["copenhagen-eccentric", "Copenhagen Eccentric", "copenhagen-adduction", "copenhagen-adduction", ["copenhagen-adduction", "copenhagen-plank"], "Copenhagen adduction standard", ["Slow 3-5 sec lowering", "Control through full range", "Use assistance on way up"], ["Dropping uncontrolled", "Range before strength", "Groin pain ignored"]],
    ],
  },
  {
    sub: "Foot",
    exercises: [
      ["foot-intrinsic-raise", "Foot Intrinsic Raise", "short-foot-drill", "movement-prep", ["toe-yoga", "tibialis-raise"], "Barefoot standing tolerance", ["Doming arch without curling toes", "Heel and ball stay down", "Low reps high quality"], ["Toe clawing floor", "Cramping without rest", "Painful plantar forcing"]],
      ["short-foot-drill", "Short Foot Drill", "toe-yoga", "foot-intrinsic-raise", ["foot-intrinsic-raise", "single-leg-balance"], "Foot intrinsic raise standard", ["Spread toes lightly", "Arch lifts without toe curl", "Hold 5-10 sec"], ["Curling toes gripping", "Over-cramping arch", "No progression to balance"]],
      ["toe-yoga", "Toe Yoga", "short-foot-drill", "short-foot-drill", ["foot-intrinsic-raise", "short-foot-drill"], "Short foot drill standard", ["Isolate big toe lifts", "Keep other toes down", "Alternate sides slowly"], ["Whole foot moving", "Forcing cramping", "Skipping strength work"]],
    ],
  },
  {
    sub: "Ankle",
    exercises: [
      ["ankle-cars", "Ankle CARs", "ankle-mobility-wall", "calf-stretch", ["end-range-ankle-lift", "deep-squat-hold"], "Calf stretch and knee flexion OK", ["Knee still while foot circles", "Both directions smooth", "Controlled slow tempo"], ["Moving knee with ankle", "Rushing circles", "Painful inversion forcing"]],
      ["ankle-mobility-wall", "Ankle Mobility Wall Drill", "end-range-ankle-lift", "ankle-cars", ["calf-stretch", "deep-squat-hold"], "Ankle CARs standard", ["Heel down priority", "Pulse into dorsiflexion", "Measure progress over weeks"], ["Heel lifting early", "Knee collapsing inward", "Bouncing aggressively"]],
      ["end-range-ankle-lift", "End-Range Ankle Lift", "ankle-inversion-eversion", "ankle-mobility-wall", ["tibialis-raise", "ankle-cars"], "Wall drill familiarity", ["Lift toes at end range", "Hold 2-3 seconds", "Control lowering"], ["Cramping without pause", "Forcing painful range", "Skipping calf prep"]],
      ["ankle-inversion-eversion", "Ankle Inversion Eversion", "end-range-ankle-lift", "end-range-ankle-lift", ["ankle-cars", "ankle-mobility-wall"], "End-range ankle lift standard", ["Seated or standing support", "Slow controlled tilts", "Stop before sharp pain"], ["Fast oscillations", "Loading painful range", "Ignoring nerve symptoms"]],
    ],
  },
  {
    sub: "Calf",
    exercises: [
      ["calf-stretch", "Standing Calf Stretch", "tibialis-raise", "movement-prep", ["ankle-mobility-wall", "soleus-raise"], "Wall or step available", ["Heel heavy hips square", "Hold 30-45 sec", "Breathe into stretch"], ["Heel lifting", "Foot pronating", "Bouncing stretch"]],
      ["tibialis-raise", "Tibialis Raise", "soleus-raise", "calf-stretch", ["ankle-cars", "foot-intrinsic-raise"], "Calf stretch completed", ["Toes up high", "Control lowering", "Back against wall support"], ["Using momentum", "Knees extending", "Too many reps early"]],
      ["soleus-raise", "Soleus Raise", "standing-calf-raise", "tibialis-raise", ["calf-stretch", "achilles-isometric"], "Tibialis raise standard", ["Bent knee 20-30°", "Rise onto balls of feet", "Pause at top"], ["Straightening knee", "Bouncing at bottom", "Short range of motion"]],
      ["standing-calf-raise", "Standing Calf Raise", "standing-calf-raise", "soleus-raise", ["eccentric-calf-raise", "calf-raise-hold"], "Soleus raise standard", ["Full plantarflexion pause", "Control 3 sec lowering", "Straight legs"], ["Bouncing at bottom", "Rolling onto outer foot", "Too much load early"]],
    ],
  },
  {
    sub: "Achilles",
    exercises: [
      ["achilles-isometric", "Achilles Isometric", "soleus-isometric", "calf-stretch", ["standing-calf-raise", "patellar-isometric"], "Calf stretch and raise base", ["Mid-range hold 30-45 sec", "Pain-free load", "Even pressure through foot"], ["Holding at painful angle", "Too much load day one", "Ignoring morning stiffness spike"]],
      ["soleus-isometric", "Soleus Isometric", "eccentric-calf-raise", "achilles-isometric", ["soleus-raise", "achilles-isometric"], "Achilles isometric standard", ["Bent knee isometric hold", "Heel loaded pain-free", "Hold then relax"], ["Straight knee only", "Pain above 3/10", "Skipping straight-leg work later"]],
      ["eccentric-calf-raise", "Eccentric Calf Raise", "calf-raise-hold", "soleus-isometric", ["standing-calf-raise", "soleus-isometric"], "Soleus isometric standard", ["Rise two legs lower one", "5 sec lowering phase", "Stop before sharp pain"], ["Dropping fast", "Too much range early", "Skipping isometric prep"]],
      ["calf-raise-hold", "Calf Raise Hold", "eccentric-calf-raise", "eccentric-calf-raise", ["achilles-isometric", "standing-calf-raise"], "Eccentric calf raise standard", ["Top position isometric", "Straight and bent knee variants", "Hold 20-30 sec"], ["Cramping without rest", "Rising onto toes unevenly", "Painful hold forcing"]],
    ],
  },
  {
    sub: "Hip Flexor",
    exercises: [
      ["half-kneeling-hip-flexor-mob", "Half-Kneeling Hip Flexor Mobilization", "couch-stretch-prep", "deep-squat-hold", ["standing-hip-flexor-march", "hip-flexor-band-activation"], "Half-kneeling tolerance", ["Posterior pelvic tilt", "Squeeze glute on back leg", "Pulse or hold"], ["Arching lumbar", "Front knee over toe pain", "Bouncing aggressively"]],
      ["couch-stretch-prep", "Couch Stretch Prep", "standing-hip-flexor-march", "half-kneeling-hip-flexor-mob", ["half-kneeling-hip-flexor-mob", "atg-split-squat"], "Half-kneeling hip flexor mob", ["Upright torso glute engaged", "Progress foot height slowly", "Breathe in stretch"], ["Lumbar hyperextension", "Knee compressive pain", "Max depth day one"]],
      ["standing-hip-flexor-march", "Standing Hip Flexor March", "hip-flexor-band-activation", "couch-stretch-prep", ["half-kneeling-hip-flexor-mob", "single-leg-balance"], "Couch stretch prep standard", ["Tall posture", "Drive knee without leaning back", "Pause at top"], ["Extension through lumbar", "Rotating pelvis", "No pause at top"]],
      ["hip-flexor-band-activation", "Hip Flexor Band Activation", "standing-hip-flexor-march", "standing-hip-flexor-march", ["standing-hip-flexor-march", "half-kneeling-hip-flexor-mob"], "Standing hip flexor march standard", ["Drive knee against band", "Keep ribs down", "Controlled return"], ["Leaning away from band", "Using arms to cheat", "Hyperextending back"]],
    ],
  },
  {
    sub: "Hamstrings",
    exercises: [
      ["assisted-nordic-curl", "Assisted Nordic Curl", "nordic-curl", "glute-bridge", ["slider-hamstring-curl", "hip-hinge-dowel"], "Glute bridge and hinge base", ["Band or partner assists at hips", "Control lowering slowly", "Hands catch at bottom"], ["Falling uncontrolled", "Hips bending not hinging", "Skipping eccentric focus"]],
      ["nordic-curl", "Nordic Curl", "slider-hamstring-curl", "assisted-nordic-curl", ["assisted-nordic-curl", "razor-curl"], "Assisted nordic standard", ["Anchored feet hips extended", "Lower with control", "Push lightly at bottom only"], ["Breaking at hips", "Dropping to floor fast", "Using hands to pull up"]],
      ["slider-hamstring-curl", "Slider Hamstring Curl", "razor-curl", "nordic-curl", ["glute-bridge", "assisted-nordic-curl"], "Nordic curl or bridge base", ["Hips up throughout", "Slide heels to glutes", "Control return"], ["Hips dropping", "Knees flaring wide", "Using momentum"]],
      ["razor-curl", "Razor Curl", "slider-hamstring-curl", "slider-hamstring-curl", ["nordic-curl", "assisted-nordic-curl"], "Slider hamstring curl standard", ["Minimal hip lift", "Full knee extension each rep", "Slow eccentric priority"], ["Hips bridging up", "Shortening range", "Hamstring cramping without pause"]],
    ],
  },
  {
    sub: "VMO",
    exercises: [
      ["terminal-knee-extension", "Terminal Knee Extension", "step-down", "wall-sit", ["patellar-isometric", "spanish-squat"], "Wall sit or patellar isometric base", ["Band behind knee", "Extend last 20° only", "Squeeze quad at top"], ["Hyperextending knee", "Band too heavy", "Shifting hips sideways"]],
      ["step-down", "Step Down", "vmo-wall-sit", "terminal-knee-extension", ["sit-to-stand", "poliquin-step"], "Terminal knee extension standard", ["Slow 3 sec lowering", "Knee tracks over toe", "Tap heel lightly"], ["Knee valgus on descent", "Dropping fast", "Step too high early"]],
      ["vmo-wall-sit", "VMO Wall Sit", "wall-sit", "step-down", ["wall-sit", "terminal-knee-extension"], "Step down standard", ["Feet shoulder-width", "Hold 30-60 sec", "Press knees out lightly"], ["Knees caving inward", "Hands on thighs", "Holding breath"]],
      ["wall-sit", "Wall Sit", "vmo-wall-sit", "vmo-wall-sit", ["sit-to-stand", "patellar-isometric"], "VMO wall sit standard", ["Back flat to wall", "Thighs parallel when ready", "Even foot pressure"], ["Hands on thighs", "Knees past toes excessively", "Sliding down too low early"]],
    ],
  },
  {
    sub: "Posterior Chain",
    exercises: [
      ["back-extension", "Back Extension", "reverse-hyper", "glute-bridge", ["good-morning", "hip-hinge-dowel"], "Glute bridge and hinge awareness", ["Hinge at hips not lumbar", "Squeeze glutes at top", "Neutral neck"], ["Hyperextending at top", "Using momentum", "Rounding on descent"]],
      ["reverse-hyper", "Reverse Hyper", "glute-ham-raise", "back-extension", ["glute-bridge", "back-extension"], "Back extension standard", ["Control legs through range", "Glutes initiate lift", "No swinging"], ["Excessive lumbar hyperextension", "Momentum swinging", "Range before control"]],
      ["glute-ham-raise", "Glute Ham Raise", "good-morning", "reverse-hyper", ["nordic-curl", "back-extension"], "Reverse hyper standard", ["Hips extended throughout", "Hamstrings control descent", "Hands assist lightly only"], ["Breaking at hips", "Falling forward uncontrolled", "Skipping eccentric phase"]],
      ["good-morning", "Good Morning", "romanian-deadlift", "glute-ham-raise", ["hip-hinge-dowel", "back-extension"], "Glute ham raise or hinge base", ["Soft knees hinge at hips", "Bar or hands on upper back", "Feel hamstrings load"], ["Rounding lumbar", "Too much load early", "Squatting not hinging"]],
    ],
  },
];

function inferEquipment(id, sub) {
  if (id.includes("landmine") || id.includes("barbell") || id === "good-morning") return ["barbell"];
  if (id.includes("trap-bar") || id.includes("yoke")) return ["barbell"];
  if (
    id.includes("pallof") ||
    id.includes("band-") ||
    id.includes("hip-flexor-band") ||
    id === "terminal-knee-extension" ||
    id === "spanish-squat"
  )
    return id.includes("pallof") && !id.includes("band-") ? ["cable"] : ["bodyweight"];
  if (id.includes("sled") || id.includes("prowler")) return ["sled"];
  if (id.includes("bike") || id.includes("assault-bike")) return ["bike"];
  if (id.includes("rower") || id.includes("row-")) return ["machine"];
  if (id.includes("ski-erg")) return ["ski_erg"];
  if (id.includes("sandbag")) return ["bodyweight"];
  if (
    id.includes("carry") ||
    id.includes("farmer") ||
    id.includes("suitcase") ||
    id.includes("rack-march") ||
    id.includes("ruck")
  )
    return ["dumbbell"];
  if (id.includes("stir-the-pot") || id.includes("rollout")) return ["barbell", "bodyweight"];
  if (id.includes("copenhagen") || id.includes("spanish-squat")) return ["bodyweight", "box"];
  if (sub === "Foot" || sub === "Ankle" || sub === "Calf" || sub === "Achilles") return ["bodyweight"];
  if (CONDITIONING_SUBS.has(sub) && !id.includes("carry") && !id.includes("sled") && !id.includes("ruck"))
    return ["bodyweight"];
  return ["bodyweight"];
}

function inferMuscles(id, sub) {
  if (sub === "Core" || sub === "Anti-Extension" || sub === "Anti-Rotation" || sub === "Anti-Lateral Flexion")
    return { primary: ["core"], secondary: ["glutes", "shoulders"] };
  if (sub === "Rotation")
    return { primary: ["core"], secondary: ["glutes", "shoulders"] };
  if (sub === "Carry" || sub === "Farmer Carry" || sub === "Sled")
    return { primary: ["core", "shoulders"], secondary: ["glutes", "back"] };
  if (CONDITIONING_SUBS.has(sub))
    return { primary: ["quads", "glutes", "calves"], secondary: ["core", "hamstrings"] };
  if (sub === "Robustness")
    return { primary: ["shoulders"], secondary: ["core", "calves"] };
  if (sub === "ATG" || sub === "VMO" || sub === "Tendon")
    return { primary: ["quads"], secondary: ["glutes", "core"] };
  if (sub === "Foot" || sub === "Ankle" || sub === "Calf" || sub === "Achilles")
    return { primary: ["calves"], secondary: ["core"] };
  if (sub === "Hip Flexor")
    return { primary: ["hip_flexors"], secondary: ["glutes", "core"] };
  if (sub === "Hamstrings" || sub === "Posterior Chain")
    return { primary: ["hamstrings", "glutes"], secondary: ["back", "core"] };
  return { primary: ["core"], secondary: ["glutes"] };
}

function inferContra(sub, id) {
  if (sub === "Carry" || sub === "Farmer Carry" || sub === "Sled") return ["lower_back", "shoulder"];
  if (sub === "Anti-Extension" || sub === "Core") return ["lower_back"];
  if (sub === "Anti-Lateral Flexion") return ["shoulder", "lower_back"];
  if (sub === "Rotation" || sub === "Anti-Rotation") return ["lower_back", "shoulder"];
  if (CONDITIONING_SUBS.has(sub)) return ["knee", "ankle"];
  if (sub === "Achilles" || sub === "Calf" || sub === "Ankle" || sub === "Foot") return ["ankle"];
  if (sub === "Tendon" || sub === "VMO") return ["knee"];
  if (sub === "Hamstrings" || sub === "Posterior Chain") return ["lower_back", "knee"];
  if (sub === "ATG" || sub === "Hip Flexor") return ["knee", "hip"];
  return ["knee"];
}

function inferJointStress(sub, id) {
  if (sub === "Anti-Extension" || sub === "Core")
    return { lowerBack: id.includes("rollout") ? "moderate" : "low", shoulder: "low" };
  if (sub === "Carry" || sub === "Farmer Carry")
    return { lowerBack: "moderate", shoulder: id.includes("overhead") ? "moderate" : "low" };
  if (sub === "Sled") return { knee: "moderate", lowerBack: "moderate" };
  if (CONDITIONING_SUBS.has(sub))
    return { knee: id.includes("sprint") || id.includes("interval") || id.includes("hill") ? "moderate" : "low", ankle: "low" };
  if (sub === "Achilles" || sub === "Tendon")
    return { ankle: "moderate", knee: sub === "Tendon" ? "moderate" : "low" };
  if (sub === "Hamstrings" || sub === "Posterior Chain")
    return { lowerBack: id.includes("good-morning") ? "moderate" : "low", knee: "moderate" };
  if (sub === "ATG" || sub === "VMO")
    return { knee: "moderate", ankle: sub === "ATG" ? "moderate" : "low" };
  return { knee: "low", ankle: "low" };
}

function inferMeta(id, sub) {
  let difficulty = 3;
  let fatigueCost = CONDITIONING_SUBS.has(sub) ? 45 : ROBUSTNESS_SUBS.has(sub) ? 18 : 35;
  let transferScore = CONDITIONING_SUBS.has(sub) ? 82 : ROBUSTNESS_SUBS.has(sub) ? 76 : 80;

  const easy = new Set([
    "supine-dead-bug",
    "dead-bug",
    "cat-cow",
    "recovery-walk",
    "zone2-run",
    "bike-zone2",
    "rower-zone2",
    "ankle-cars",
    "calf-stretch",
    "foot-intrinsic-raise",
    "short-foot-drill",
    "scap-push-up",
    "band-pull-apart",
    "knee-side-plank",
    "deep-squat-hold",
    "patellar-isometric",
  ]);

  const hard = new Set([
    "standing-rollout",
    "yoke-carry",
    "hyrox-simulation",
    "row-2k-test",
    "nordic-curl",
    "razor-curl",
    "glute-ham-raise",
    "good-morning",
    "overhead-carry",
    "hill-sprint-interval",
    "assault-bike-interval",
    "poliquin-step",
    "loaded-atg-split-squat",
  ]);

  if (easy.has(id)) {
    difficulty = 2;
    fatigueCost -= 10;
    transferScore -= 5;
  } else if (hard.has(id)) {
    difficulty = 5;
    fatigueCost += 25;
    transferScore += 5;
  } else if (sub === "Intervals" || sub === "Tempo") {
    difficulty = 4;
    fatigueCost += 15;
  } else if (sub === "Carry" && id.includes("overhead")) {
    difficulty = 4;
    fatigueCost += 10;
  }

  fatigueCost = Math.min(90, Math.max(15, fatigueCost));
  const recoveryCost = Math.min(80, Math.max(10, Math.round(fatigueCost * (CONDITIONING_SUBS.has(sub) ? 0.75 : 0.85))));
  transferScore = Math.min(95, Math.max(70, transferScore));

  return { difficulty, fatigueCost, recoveryCost, transferScore };
}

function sanitizeLinks(_id, links, batchIds) {
  return links.map((link) => {
    if (batchIds.has(link) || SAFE_ANCHORS.has(link)) return link;
    if (/squat|lunge|step|atg|vmo|wall-sit|spanish|copenhagen|patellar/.test(link)) return "goblet-squat";
    if (/carry|farmer|sled|ruck|yoke|sandbag|trap-bar/.test(link)) return "farmer-carry";
    if (/sprint|interval|tempo|fartlek|hill|run|walk|zone2|bike|row|ski/.test(link)) return "zone2-run";
    if (/pallof|anti-rotation|plank|rollout|dead-bug|bird-dog|hollow|bear/.test(link)) return "dead-bug";
    if (/ankle|calf|achilles|foot|toe|tibialis|soleus/.test(link)) return "ankle-cars";
    if (/hip-flexor|couch-stretch|hip/.test(link)) return "deep-squat-hold";
    if (/hamstring|nordic|razor|posterior|hyper|good-morning/.test(link)) return "hip-hinge-dowel";
    if (/scap|band-pull|balance|robust/.test(link)) return "band-pull-apart";
    if (/rotation|chop|landmine|cat-cow/.test(link)) return "cat-cow";
    return "movement-prep";
  });
}

function emitExercise([id, name, prog, reg, alts, prereq, cues, mistakes], sub) {
  const isConditioning = CONDITIONING_SUBS.has(sub);
  const isRobustness = ROBUSTNESS_SUBS.has(sub);
  const dbCat = isConditioning ? "conditioning" : isRobustness ? "movement_prep" : "core";
  const movementPattern = PATTERN_BY_SUB[sub] ?? "brace";
  const equipment = inferEquipment(id, sub);
  const { primary, secondary } = inferMuscles(id, sub);
  const contraindications = inferContra(sub, id);
  const jointStress = inferJointStress(sub, id);
  const { difficulty, fatigueCost, recoveryCost, transferScore } = inferMeta(id, sub);
  const primaryQuality = QUALITY_BY_SUB[sub] ?? "stability";
  const painArea = contraindications[0];
  const altsArr = Array.isArray(alts) ? alts : [alts];

  const movementIntent = isConditioning
    ? ["develop_capacity", "restore_recovery"]
    : isRobustness
      ? ["develop_capacity", "improve_mobility", "restore_recovery"]
      : ["develop_lower_force", "restore_recovery"];

  const equipSwap = equipment.includes("barbell")
    ? "No barbell: use dumbbell or band alternative from graph"
    : equipment.includes("sled")
      ? "No sled: use farmer carry or ruck march from graph"
      : equipment.includes("bike") || equipment.includes("machine") || equipment.includes("ski_erg")
        ? "No machine: use run or bike alternative from graph"
        : equipment.includes("cable")
          ? "No cable: use band pallof or plank alternative from graph"
          : equipment.includes("dumbbell")
            ? "No dumbbells: use bodyweight carry regression from graph"
            : "No equipment: use bodyweight regression from graph";

  return `  batch4Exercise({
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
 * ATHLETE Master Exercise Database — Batch 4: Core & Conditioning
 * 110 curated exercises. Run build to materialize.
 */
import { batch4Exercise } from "../data/exercises/batches/batch4/authoring";
import type { CompactExerciseInput } from "../types/masterExercise";

export function getBatch4Exercises(): CompactExerciseInput[] {
  return BATCH4_EXERCISES;
}

const BATCH4_EXERCISES: CompactExerciseInput[] = [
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
  "supine-dead-bug", "dead-bug", "plank", "rkc-plank", "hollow-hold", "bear-crawl",
  "rack-march", "suitcase-carry", "cross-body-carry", "front-rack-carry", "overhead-carry",
  "cat-cow", "quadruped-rotation", "bird-dog", "half-kneeling-chop", "landmine-rotation",
  "band-pallof-press", "anti-rotation-hold", "pallof-press", "pallof-walkout", "landmine-anti-rotation",
  "tuck-hold", "incline-plank", "stir-the-pot", "barbell-rollout", "standing-rollout",
  "knee-side-plank", "side-plank", "side-plank-hip-lift", "copenhagen-plank", "oblique-squeeze",
  "mixed-modal-conditioning", "circuit-farmer-walk", "hyrox-simulation", "ruck-march",
  "bike-zone2", "assault-bike-zone2", "bike-interval", "assault-bike-interval",
  "rower-zone2", "rower-interval", "row-500m-repeat", "row-2k-test",
  "ski-erg-zone2", "ski-erg-interval", "ski-erg-tempo",
  "sled-march", "backward-sled-drag", "forward-sled-drag", "prowler-push",
  "farmer-carry", "trap-bar-carry", "sandbag-carry", "yoke-carry",
  "sprint-interval-30-30", "sprint-interval-20s", "hill-sprint-interval", "run-400m-repeat", "fartlek-run",
  "tempo-run", "run-800m-tempo", "tempo-sprint-conditioning", "build-up-sprint",
  "zone2-run", "incline-walk-zone2", "easy-spin-recovery", "recovery-walk",
  "scap-push-up", "band-pull-apart", "single-leg-balance",
  "deep-squat-hold", "atg-split-squat", "loaded-atg-split-squat", "cyclist-squat", "poliquin-step",
  "patellar-isometric", "spanish-squat", "copenhagen-adduction", "copenhagen-eccentric",
  "foot-intrinsic-raise", "short-foot-drill", "toe-yoga",
  "ankle-cars", "ankle-mobility-wall", "end-range-ankle-lift", "ankle-inversion-eversion",
  "calf-stretch", "tibialis-raise", "soleus-raise", "standing-calf-raise",
  "achilles-isometric", "soleus-isometric", "eccentric-calf-raise", "calf-raise-hold",
  "half-kneeling-hip-flexor-mob", "couch-stretch-prep", "standing-hip-flexor-march", "hip-flexor-band-activation",
  "assisted-nordic-curl", "nordic-curl", "slider-hamstring-curl", "razor-curl",
  "terminal-knee-extension", "step-down", "vmo-wall-sit", "wall-sit",
  "back-extension", "reverse-hyper", "glute-ham-raise", "good-morning",
];

const missingIds = expectedIds.filter((id) => !batchIds.has(id));
const extraIds = [...batchIds].filter((id) => !expectedIds.includes(id));

console.log(`Wrote ${count} exercises to ${OUT}`);
if (count !== 110) console.error(`Expected 110 exercises, got ${count}`);
if (missingIds.length) console.error("Missing IDs:", missingIds.join(", "));
if (extraIds.length) console.error("Extra IDs:", extraIds.join(", "));
if (linkErrors.length) {
  console.error(`Unresolved links (${linkErrors.length}):`, linkErrors.join(", "));
} else {
  console.log("All graph links resolved.");
}
