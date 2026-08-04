/**
 * Generates scripts/batch1-movement-prep-catalog.ts (110 exercises).
 * Run: node scripts/_gen-batch1.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "batch1-movement-prep-catalog.ts");

/** @type {Array<{sub:string, exercises:Array<Record<string,unknown>>}>} */
const SECTIONS = [
  {
    sub: "Breathing",
    exercises: [
      ["nasal-breathing-walk", "Nasal Breathing Walk", "diaphragmatic-breathing", "box-breathing", ["90-90-breathing-drill", "recovery-walk"], "Pain-free walking", ["Inhale and exhale through nose only", "Stay relaxed through ribcage", "Build nasal tolerance gradually"], ["Mouth breathing under effort", "Holding breath while walking", "Walking too fast for nasal only"]],
      ["diaphragmatic-breathing", "Diaphragmatic Breathing", "crocodile-breathing", "box-breathing", ["90-90-breathing-drill", "supine-breathing-hold"], "Quiet resting state", ["Hand on belly rises first", "Slow 4-count inhale", "Longer exhale than inhale"], ["Chest-only breathing", "Rushing breath cycles", "Tension in neck and jaw"]],
      ["box-breathing", "Box Breathing", "diaphragmatic-breathing", "nasal-breathing-walk", ["crocodile-breathing", "parasympathetic-breathing"], "Basic breath awareness", ["Equal inhale, hold, exhale, hold", "4-count each phase", "Stay relaxed in holds"], ["Gripping during holds", "Over-breathing", "Dizziness from forced holds"]],
      ["crocodile-breathing", "Crocodile Breathing", "diaphragmatic-breathing", "box-breathing", ["90-90-breathing-drill", "supine-breathing-hold"], "Prone comfort", ["Prone with forehead support", "Belly presses floor on inhale", "Slow nasal breathing"], ["Lumbar overextension prone", "Neck cranked back", "Forcing large breaths"]],
      ["90-90-breathing-drill", "90-90 Breathing Drill", "crocodile-breathing", "diaphragmatic-breathing", ["supine-breathing-hold", "legs-up-wall"], "Supine hip mobility", ["90° hips and knees", "Low back stays heavy", "Exhale to feel abs engage"], ["Ribs flaring", "Chasing big breath over position", "Hamstring cramping"]],
      ["supine-breathing-hold", "Supine Breathing Hold", "90-90-breathing-drill", "diaphragmatic-breathing", ["legs-up-wall", "parasympathetic-breathing"], "Supine 90-90 position", ["Pause 2-3 sec after exhale", "Stay calm through hold", "Resume without gasping"], ["Breath holding too long", "Anxiety during pause", "Chest breathing only"]],
      ["breathing-ladder-warmup", "Breathing Ladder Warmup", "box-breathing", "nasal-breathing-walk", ["diaphragmatic-breathing", "movement-prep"], "Box breathing familiarity", ["Add one count per round", "Cap ladder at sustainable pace", "Return down the ladder"], ["Racing up the ladder", "Losing nasal breathing", "Skipping recovery between rounds"]],
      ["parasympathetic-breathing", "Parasympathetic Breathing", "box-breathing", "recovery-walk", ["legs-up-wall", "crocodile-breathing"], "Post-session or high arousal", ["Extended exhale emphasis", "Soft jaw and shoulders", "6-10 slow cycles"], ["Aggressive inhale focus", "Doing before high-output work", "Ignoring dizziness"]],
    ],
  },
  {
    sub: "Soft Tissue",
    exercises: [
      ["foam-roll-quads", "Foam Roll Quads", "foam-roll-hip-flexor", "lacrosse-ball-quad", ["couch-stretch-prep", "half-kneeling-hip-flexor-mob"], "Pressure tolerance", ["Slow rolls not fast passes", "Pause on tender spots 20-30s", "Breathe through discomfort"], ["Rolling directly on knee", "Max pressure day one", "Replacing strength work with rolling only"]],
      ["foam-roll-hip-flexor", "Foam Roll Hip Flexor", "half-kneeling-hip-flexor-mob", "foam-roll-quads", ["couch-stretch-prep", "hip-flexor-band-activation"], "Quad roll tolerance", ["Angle roller at hip crease", "Small oscillations", "Keep core gently braced"], ["Hyperextending lumbar", "Rolling bone on ASIS", "Aggressive pain chasing"]],
      ["foam-roll-glutes", "Foam Roll Glutes", "lacrosse-ball-piriformis", "foam-roll-hamstrings", ["figure-four-glute-stretch", "pigeon-prep-stretch"], "Glute pressure tolerance", ["Cross ankle over knee optional", "Hunt lateral hip not sciatic pain", "Short controlled passes"], ["Sitting on roller spine", "Numbing sciatic nerve", "Rolling too fast"]],
      ["foam-roll-hamstrings", "Foam Roll Hamstrings", "lacrosse-ball-hamstring", "foam-roll-glutes", ["jefferson-curl", "hip-hinge-dowel"], "Hamstring pressure OK", ["Support hands behind", "Roll mid-belly of hamstring", "Avoid aggressive knee hyperextension"], ["Rolling behind knee", "Forcing ROM after rolling", "Using roll as only hamstring strategy"]],
      ["foam-roll-calves", "Foam Roll Calves", "lacrosse-ball-foot", "foam-roll-hamstrings", ["calf-stretch", "soleus-raise"], "Calf pressure tolerance", ["Rotate leg to hit medial/lateral", "Pause on soleus lower third", "Keep ankle relaxed"], ["Rolling achilles tendon", "Pointing toes hard", "Max pressure on tendon"]],
      ["foam-roll-t-spine", "Foam Roll T-Spine", "thoracic-extension-roller", "open-book-stretch", ["cat-cow", "thread-the-needle"], "Supine floor comfort", ["Roll mid-back not lumbar", "Hands support head", "Small extension pulses"], ["Rolling lower back", "Dropping head unsupported", "Forcing crack over movement"]],
      ["foam-roll-lats", "Foam Roll Lats", "lat-stretch-wall", "foam-roll-t-spine", ["dead-hang-prep", "band-pull-apart"], "Side-lying tolerance", ["Arm overhead opens lat", "Roll posterior rib line", "Breathe into stretch side"], ["Rolling armpit nerve bundle", "Shrugging shoulder to ear", "Combining with fatigued pulling"]],
      ["lacrosse-ball-foot", "Lacrosse Ball Foot Release", "toe-yoga", "foam-roll-calves", ["foot-intrinsic-raise", "short-foot-drill"], "Standing balance", ["Seated or standing support", "Slow pressure on arch", "Avoid sharp heel pain"], ["Standing on ball full weight day one", "Rolling bruised tissue", "Replacing foot strengthening"]],
      ["lacrosse-ball-piriformis", "Lacrosse Ball Piriformis", "figure-four-glute-stretch", "foam-roll-glutes", ["pigeon-prep-stretch", "banded-hip-distraction"], "Figure-four tolerance", ["Gentle pressure only", "Stop before sciatic symptoms", "Short holds 30-45s"], ["Deep glute compression on nerve", "Long static compression", "Ignoring leg symptoms"]],
      ["lacrosse-ball-hamstring", "Lacrosse Ball Hamstring", "foam-roll-hamstrings", "hip-hinge-dowel", ["jefferson-curl", "romanian-deadlift"], "Seated support available", ["Small circles on tender area", "Avoid behind knee", "Pair with active hinge after"], ["Max pressure on tendon insertion", "Rolling when acutely strained", "Skipping active prep after"]],
    ],
  },
  {
    sub: "Mobility",
    exercises: [
      ["cat-cow", "Cat-Cow", "cat-cow-flow", "childs-pose-rock", ["thread-the-needle", "segmental-cat-cow"], "Quadruped tolerance", ["Initiate from pelvis", "Slow segmental motion", "Full easy breaths each cycle"], ["Only moving neck", "Collapsing mid-back", "Rushing reps"]],
      ["worlds-greatest-stretch", "World's Greatest Stretch", "deep-lunge-hip-mob", "inchworm", ["lateral-lunge-prep", "open-book-stretch"], "Hip flexion tolerance", ["Back knee down for stability", "Elbow to instep then rotate", "Own each position 2-3s"], ["Losing front knee stack", "Skipping thoracic reach", "Dropping into pain"]],
      ["inchworm", "Inchworm", "walkout-plank", "worlds-greatest-stretch", ["down-dog-prep", "hip-hinge-dowel"], "Standing hamstring tolerance", ["Soft knees if needed", "Walk hands out to strong plank", "Walk feet to hands with control"], ["Hyperextending lumbar walking in", "Sagging plank", "Bouncing hamstrings"]],
      ["quadruped-rock-back", "Quadruped Rock Back", "childs-pose-rock", "cat-cow", ["deep-squat-hold", "90-90-hip-switch"], "Quadruped position", ["Hips back to heels range", "Keep spine neutral", "Breathe at end range"], ["Collapsing lumbar", "Forcing hips to heels", "Hands sliding forward"]],
      ["childs-pose-rock", "Child's Pose Rock", "quadruped-rock-back", "cat-cow", ["prayer-stretch-tspine", "down-dog-prep"], "Knee flexion tolerance", ["Knees wide or narrow intentionally", "Rock gently into hip flexion", "Relax shoulders"], ["Compressive knee pain ignored", "Static hold only forever", "Forcing chest to floor"]],
      ["down-dog-prep", "Down Dog Prep", "inchworm", "childs-pose-rock", ["walkout-plank", "worlds-greatest-stretch"], "Wrist and hamstring tolerance", ["Bend knees to flatten back", "Push floor away", "Heels heavy not forced down"], ["Locked elbows", "Rounded thoracic", "Max ankle force"]],
      ["prone-scorpion", "Prone Scorpion", "open-book-stretch", "lying-hip-rotation", ["thread-the-needle", "90-90-hip-switch"], "Prone lumbar comfort", ["Reach foot across slowly", "Keep shoulders down", "Small range first"], ["Lumbar twisting not thoracic/hip", "Forcing foot to floor", "Fast leg swing"]],
      ["segmental-cat-cow", "Segmental Cat-Cow", "cat-cow", "cat-cow-flow", ["quadruped-rock-back", "jefferson-curl"], "Cat-cow proficiency", ["One vertebra at a time", "Pause between segments", "Use mirror or video"], ["Moving in chunks", "Holding breath", "Chasing speed"]],
    ],
  },
  {
    sub: "Activation",
    exercises: [
      ["glute-bridge-march", "Glute Bridge March", "single-leg-glute-bridge", "miniband-glute-bridge", ["hip-thrust-machine", "glute-bridge"], "Bilateral bridge standard", ["Level hips during march", "Drive through heel", "Pause each step"], ["Hyperextending lumbar", "Hips dropping on march", "Rushing tempo"]],
      ["miniband-glute-bridge", "Miniband Glute Bridge", "glute-bridge", "glute-bridge-march", ["monster-walk-forward", "miniband-clamshell"], "Band above knees", ["Push knees out into band", "Full hip extension", "2-sec squeeze top"], ["Knees collapsing inward", "Pushing through toes only", "Overarching back"]],
      ["miniband-clamshell", "Miniband Clamshell", "side-lying-hip-abduction", "monster-walk", ["miniband-glute-bridge", "lateral-band-walk"], "Side-lying comfort", ["Heels stay connected", "Open from hip not lumbar", "Control lowering"], ["Rolling pelvis back", "Using momentum", "Band too heavy"]],
      ["monster-walk-forward", "Monster Walk Forward", "monster-walk", "lateral-band-walk", ["miniband-monster-walk", "miniband-lateral-walk"], "Band at ankles or knees", ["Athletic stance", "Small controlled steps", "Knees track over toes"], ["Feet too wide", "Stiff upright torso", "Band snapping back"]],
      ["lateral-band-walk", "Lateral Band Walk", "monster-walk-forward", "miniband-lateral-walk", ["miniband-clamshell", "cossack-squat"], "Band placement set", ["Sit hips slightly back", "Lead with knee not foot", "Constant band tension"], ["Valgus collapse", "Standing too tall", "Short choppy steps only"]],
      ["standing-hip-flexor-march", "Standing Hip Flexor March", "a-skip", "march-skip", ["hip-flexor-band-activation", "high-knee-march"], "Single-leg balance", ["Tall posture", "Drive knee without leaning back", "Pause at top"], ["Extension through lumbar", "Rotating pelvis", "No pause at top"]],
      ["hip-flexor-band-activation", "Hip Flexor Band Activation", "standing-hip-flexor-march", "half-kneeling-hip-flexor-mob", ["a-skip", "march-skip"], "Band anchor low", ["Drive knee against band", "Keep ribs down", "Controlled return"], ["Leaning away from band", "Using arms to cheat", "Hyperextending back"]],
      ["prone-hip-extension-hold", "Prone Hip Extension Hold", "quadruped-hip-extension", "bird-dog", ["glute-bridge", "reverse-hyper"], "Prone tolerance", ["Heel to ceiling not back", "Glute squeeze 2-3s", "Pelvis stays level"], ["Lumbar extension substitute", "Leg too high", "Rushing reps"]],
      ["quadruped-hip-extension", "Quadruped Hip Extension", "prone-hip-extension-hold", "bird-dog", ["glute-bridge-march", "miniband-clamshell"], "Quadruped stability", ["Knee bent 90°", "Push heel to ceiling", "No lumbar shift"], ["Rotating pelvis open", "Kicking leg straight", "Speed over control"]],
      ["scapular-activation-series", "Scapular Activation Series", "scap-push-up", "wall-slide", ["band-pull-apart", "ytw"], "Pain-free shoulder elevation", ["Protract, retract, elevate with control", "Low fatigue sets", "Neck relaxed"], ["Shrugging throughout", "Bending elbows on protraction", "Too much load too soon"]],
    ],
  },
  {
    sub: "Dynamic Warm-up",
    exercises: [
      ["march-skip", "March to Skip Progression", "a-skip", "movement-prep", ["high-knee-march", "standing-hip-flexor-march"], "Walking balance", ["March first for 10m", "Progress to skip rhythm", "Tall posture throughout"], ["Overstriding skip", "Arms not synced", "Landing heavy"]],
      ["a-skip", "A-Skip", "b-skip", "march-skip", ["high-knee-march", "power-skip-prep"], "March-skip proficiency", ["Pawing action under hip", "Rhythmic contacts", "Stay tall"], ["Reaching knee forward", "Slapping ground", "Sitting in hip"]],
      ["b-skip", "B-Skip", "a-skip", "high-knee-march", ["power-skip-prep", "carioca-prep"], "A-skip standard", ["Extend leg before paw-down", "Active hamstring cue", "Same rhythm as A-skip"], ["Kicking leg up high", "Losing posture", "Crossing midline"]],
      ["high-knee-march", "High Knee March", "march-skip", "a-skip", ["standing-hip-flexor-march", "movement-prep"], "Single-leg balance", ["Drive knee to hip height", "Pause briefly at top", "Arms counter-sync"], ["Leaning back", "Knee only without hip flexion", "Rushing without pause"]],
      ["carioca-prep", "Carioca Prep", "lateral-shuffle-prep", "b-skip", ["lateral-lunge-prep", "lateral-shuffle-prep"], "Hip rotation tolerance", ["Small steps first", "Stay on balls of feet", "Rotate hips not shoulders"], ["Feet crossing too wide", "Flat feet", "Looking down entire time"]],
      ["lateral-shuffle-prep", "Lateral Shuffle Prep", "carioca-prep", "lateral-lunge-prep", ["lateral-band-walk", "lateral-shuffle-cod"], "Athletic stance", ["Hips low chest up", "Push with trail leg", "Short quick steps"], ["Crossing feet", "Standing upright", "Knees valgus"]],
      ["power-skip-prep", "Power Skip Prep", "a-skip", "b-skip", ["touchdown-skip-prep", "ankle-bounce-prep"], "Skip mechanics clean", ["Vertical intent", "Stiff ankle on contact", "Short ground contact"], ["Horizontal only", "Soft long contacts", "Volume before quality"]],
      ["touchdown-skip-prep", "Touchdown Skip Prep", "power-skip-prep", "a-skip", ["ankle-bounce-prep", "pogo-hop"], "Power skip standard", ["Stick landing briefly", "Same skip rhythm", "Quiet contacts"], ["Collapsing on landing", "Adding height too soon", "Knee cave on contact"]],
      ["walkout-plank", "Walkout to Plank", "inchworm", "down-dog-prep", ["bear-crawl-prep", "push-up"], "Hamstring tolerance", ["Plank before walkout back", "Ribs down at plank", "Controlled steps"], ["Sagging hips", "Piking hips too high", "Hands too narrow"]],
      ["bear-crawl-prep", "Bear Crawl Prep", "walkout-plank", "quadruped-rock-back", ["inchworm", "quadruped-rock-back"], "Wrist tolerance", ["Knees hover 1 inch", "Opposite hand-foot", "Short distances first"], ["Hips bouncing", "Knees too high", "Looking up collapsing neck"]],
    ],
  },
  {
    sub: "Joint Preparation",
    exercises: [
      ["shoulder-cars", "Shoulder CARs", "band-shoulder-cars", "wall-slide", ["scap-push-up", "band-pull-apart"], "Pain-free shoulder ROM", ["Slow maximal controlled circles", "No compensations from spine", "Both directions"], ["Rushing reps", "Trunk rotating", "Painful end range forcing"]],
      ["hip-cars", "Hip CARs", "90-90-hip-switch", "standing-hip-cars", ["ankle-cars", "deep-squat-hold"], "Single-leg balance assist OK", ["Slow circles at hip socket", "Trunk stays quiet", "Own end range"], ["Using momentum", "Flexing spine", "Skipping internal rotation"]],
      ["ankle-cars", "Ankle CARs", "end-range-ankle-lift", "ankle-mobility-wall", ["calf-stretch", "tibialis-raise"], "Knee pain-free flexion", ["Knee still while foot circles", "Both directions", "Smooth controlled tempo"], ["Moving knee with ankle", "Rushing circles", "Painful inversion forcing"]],
      ["wrist-cars", "Wrist CARs", "wrist-circles", "quadruped-wrist-prep", ["forearm-wall-stretch", "dead-hang-prep"], "Wrist loading tolerance", ["Closed fist or flat hand", "Slow circles each direction", "Stop before sharp pain"], ["Collapsing into extension", "Grinding painful range", "Ignoring nerve symptoms"]],
      ["spine-segmental-cars", "Spine Segmental CARs", "segmental-cat-cow", "cat-cow", ["jefferson-curl", "standing-spine-wave"], "Cat-cow proficiency", ["Isolate thoracic then lumbar", "Small ranges first", "Breath at end range"], ["Moving all at once", "Painful flexion forcing", "Speed over control"]],
      ["knee-cars", "Knee CARs", "spanish-squat", "wall-sit", ["patellar-isometric", "sit-to-stand"], "Seated or standing support", ["Rotate tibia under control", "No valgus on rotation", "Low fatigue"], ["Rotating with foot fixed wrong", "Painful meniscus forcing", "High volume"]],
      ["elbow-cars", "Elbow CARs", "forearm-pronation-supination", "wrist-cars", ["band-external-rotation", "tricep-pushdown"], "Pain-free elbow flexion", ["Slow full circles", "Shoulder stays down", "Both directions"], ["Shoulder hiking", "Forcing extension pain", "Fast reps"]],
      ["neck-cars", "Neck CARs", "chin-tuck", "upper-trap-stretch", ["cervical-rotation-mob", "wall-angels"], "No acute cervical pain", ["Small slow circles", "Shoulders relaxed", "Stop before dizziness"], ["Full aggressive circles", "Compression symptoms", "Holding breath"]],
    ],
  },
  {
    sub: "Foot & Ankle",
    exercises: [
      ["ankle-mobility-wall", "Ankle Mobility Wall Drill", "end-range-ankle-lift", "ankle-cars", ["calf-stretch", "deep-squat-hold"], "Knee tracks over toe", ["Heel down priority", "Pulse into dorsiflexion", "Measure progress over weeks"], ["Heel lifting early", "Knee collapsing inward", "Bouncing aggressively"]],
      ["end-range-ankle-lift", "End-Range Ankle Lift", "ankle-mobility-wall", "ankle-cars", ["tibialis-raise", "deep-squat-hold"], "Wall drill familiarity", ["Lift toes at end range", "Hold 2-3 seconds", "Control lowering"], ["Cramping without pause", "Forcing painful range", "Skipping calf prep"]],
      ["tibialis-raise", "Tibialis Raise", "tibialis-wall-sit", "toe-raises", ["ankle-cars", "foot-intrinsic-raise"], "Back against wall support", ["Toes up high", "Control lowering", "Full ROM each rep"], ["Using momentum", "Knees extending", "Too many reps early"]],
      ["toe-raises", "Toe Raises", "tibialis-raise", "foot-intrinsic-raise", ["short-foot-drill", "ankle-cars"], "Standing support", ["Lift all toes evenly", "Hold briefly at top", "Slow eccentric"], ["Rolling to outside foot", "Cramping without rest", "Replacing tibialis work"]],
      ["short-foot-drill", "Short Foot Drill", "toe-yoga", "foot-intrinsic-raise", ["single-leg-balance-prep", "toe-raises"], "Barefoot or minimal shoe", ["Spread toes lightly", "Arch lifts without curling", "Hold 5-10s"], ["Curling toes gripping floor", "Over-cramping arch", "No progression to balance"]],
      ["toe-yoga", "Toe Yoga", "short-foot-drill", "lacrosse-ball-foot", ["foot-intrinsic-raise", "toe-raises"], "Seated foot access", ["Isolate big toe lifts", "Keep other toes down", "Alternate sides"], ["Whole foot moving", "Forcing cramping", "Skipping strength work"]],
      ["foot-intrinsic-raise", "Foot Intrinsic Raise", "toe-raises", "short-foot-drill", ["single-leg-balance-prep", "tibialis-raise"], "Short foot awareness", ["Doming arch", "Heel and ball stay down", "Low reps high quality"], ["Toe clawing", "Cramping without rest", "Painful plantar forcing"]],
      ["ankle-bounce-prep", "Ankle Bounce Prep", "ankle-bounces", "pogo-hop", ["calf-raise", "touchdown-skip-prep"], "Calf raise standard", ["Stiff quick contacts", "Minimal knee bend", "Stay tall"], ["Knee-dominant bouncing", "Too much volume", "Soft long ground contact"]],
      ["single-leg-balance-prep", "Single-Leg Balance Prep", "single-leg-rdl", "short-foot-drill", ["march-skip", "standing-hip-flexor-march"], "Short foot drill", ["Soft knee", "Glute engaged", "30-45s holds"], ["Locked knee", "Hip hiking", "Looking down collapsing posture"]],
      ["calf-stretch", "Standing Calf Stretch", "calf-stretch-wall", "foam-roll-calves", ["ankle-mobility-wall", "soleus-raise"], "Wall or step available", ["Heel heavy", "Hips square", "Hold 30-45s"], ["Heel lifting", "Foot pronating", "Bouncing stretch"]],
    ],
  },
  {
    sub: "Hip Mobility",
    exercises: [
      ["90-90-hip-switch", "90-90 Hip Switch", "90-90-breathing-drill", "hip-cars", ["pigeon-prep-stretch", "figure-four-glute-stretch"], "90-90 position", ["Rotate hips without hands first", "Stay tall in front hip", "Control transitions"], ["Using hands to yank hips", "Lumbar rounding", "Fast sloppy switches"]],
      ["half-kneeling-hip-flexor-mob", "Half-Kneeling Hip Flexor Mobilization", "couch-stretch-prep", "hip-flexor-band-activation", ["standing-hip-flexor-march", "worlds-greatest-stretch"], "Half-kneeling tolerance", ["Posterior pelvic tilt", "Squeeze glute on back leg", "Pulse or hold"], ["Arching lumbar", "Front knee over toe pain", "Bouncing aggressively"]],
      ["couch-stretch-prep", "Couch Stretch Prep", "half-kneeling-hip-flexor-mob", "foam-roll-hip-flexor", ["pigeon-prep-stretch", "90-90-hip-switch"], "Knee flexion tolerance", ["Upright torso", "Glute engaged", "Progress foot height slowly"], ["Lumbar hyperextension", "Knee compressive pain", "Max depth day one"]],
      ["pigeon-prep-stretch", "Pigeon Prep Stretch", "figure-four-glute-stretch", "90-90-hip-switch", ["worlds-greatest-stretch", "banded-hip-distraction"], "Hip external rotation OK", ["Shin parallel when possible", "Hips square", "Breathe into stretch"], ["Knee pain on front leg", "Rotating back hip open", "Forcing chest to floor"]],
      ["figure-four-glute-stretch", "Figure-Four Glute Stretch", "pigeon-prep-stretch", "lacrosse-ball-piriformis", ["lying-hip-rotation", "glute-bridge"], "Supine or standing support", ["Ankle on opposite knee", "Pull thigh toward chest", "Keep back flat"], ["Lumbar lifting", "Aggressive knee pull", "Sciatic symptoms ignored"]],
      ["banded-hip-distraction", "Banded Hip Distraction", "half-kneeling-hip-flexor-mob", "pigeon-prep-stretch", ["cossack-squat", "deep-lunge-hip-mob"], "Band anchor secure", ["Band in hip crease", "Posterior tilt", "Oscillate gently"], ["Band on sensitive area", "Max distraction force", "No active control after"]],
      ["deep-lunge-hip-mob", "Deep Lunge Hip Mobilization", "worlds-greatest-stretch", "half-kneeling-hip-flexor-mob", ["cossack-squat", "atg-split-squat"], "Lunge pattern pain-free", ["Squeeze glute on back leg", "Small pulses", "Ribs down"], ["Front knee valgus", "Lumbar extension", "Static only no active"]],
      ["frog-stretch-prep", "Frog Stretch Prep", "cossack-squat", "deep-squat-hold", ["pigeon-prep-stretch", "90-90-hip-switch"], "Knee flexion tolerance", ["Wide knees with feet out", "Rock hips back slowly", "Short holds"], ["Knee pain inside line", "Lumbar sagging", "Long holds before control"]],
      ["adductor-rock-back", "Adductor Rock Back", "frog-stretch-prep", "cossack-squat", ["lateral-lunge-prep", "frog-stretch-prep"], "Half-kneeling wide stance", ["Rock hips back and forth", "Keep spine neutral", "Feel inner thigh load"], ["Rounding spine", "Knee valgus", "Too wide too soon"]],
      ["lying-hip-rotation", "Lying Hip Rotation", "prone-scorpion", "90-90-hip-switch", ["open-book-stretch", "thread-the-needle"], "Supine comfort", ["Figure-four position", "Rotate knee toward floor", "Control from hip"], ["Lumbar driving motion", "Forcing knee to floor", "Fast oscillations"]],
      ["standing-hip-cars", "Standing Hip CARs", "hip-cars", "standing-hip-flexor-march", ["single-leg-balance-prep", "monster-walk-forward"], "Balance assist available", ["Hold support lightly", "Slow circles", "Stay tall"], ["Gripping support hard", "Trunk lean", "Rushing circles"]],
      ["hip-airplane-prep", "Hip Airplane Prep", "single-leg-rdl", "standing-hip-cars", ["cossack-squat", "single-leg-balance-prep"], "Single-leg RDL pattern", ["Hinge with rotation open/close", "Slow tempo", "Glute loaded"], ["Rotating through knee", "Loss of balance speeding up", "No hinge first"]],
    ],
  },
  {
    sub: "Thoracic Mobility",
    exercises: [
      ["open-book-stretch", "Open Book Stretch", "thread-the-needle", "prone-scorpion", ["cat-cow", "thoracic-extension-roller"], "Side-lying comfort", ["Knees bent 90° stacked", "Open top arm to ceiling", "Follow hand with eyes"], ["Lumbar rotating not T-spine", "Forcing hand to floor", "Holding breath"]],
      ["thread-the-needle", "Thread the Needle", "open-book-stretch", "quadruped-rock-back", ["cat-cow", "prone-scorpion"], "Quadruped tolerance", ["Reach under with shoulder down", "Rotate through upper back", "Pause at end"], ["Hips shifting", "Neck cranking", "Rushing reps"]],
      ["thoracic-extension-roller", "Thoracic Extension on Roller", "foam-roll-t-spine", "prayer-stretch-tspine", ["wall-angels", "cat-cow"], "Roller on mid-back", ["Hands support head", "Extend over roller segment", "Exhale into extension"], ["Roller on lumbar", "Dropping head", "Aggressive multiple segments"]],
      ["prayer-stretch-tspine", "Prayer Stretch T-Spine", "childs-pose-rock", "thoracic-extension-roller", ["down-dog-prep", "open-book-stretch"], "Hip flexion tolerance", ["Sit hips to heels", "Reach hands long", "Breathe into upper back"], ["Lumbar flexion only", "Elbows wide collapsing", "Static without active extension after"]],
      ["wall-angels", "Wall Angels", "wall-slide", "band-pull-apart", ["shoulder-cars", "ytw"], "Back flat to wall", ["Lower back, head, hands touch wall", "Slide slow without losing contact", "Ribs down"], ["Ribs flaring", "Hands peeling off wall", "Shrugging"]],
      ["wall-slide", "Wall Slide", "wall-angels", "scap-push-up", ["shoulder-cars", "band-pull-apart"], "Pain-free flexion", ["Forearms on wall when possible", "Slide up without rib flare", "Control descent"], ["Ribs lifting", "Neck jutting forward", "Hands leaving wall"]],
      ["quadruped-extension-rotation", "Quadruped Extension-Rotation", "thread-the-needle", "open-book-stretch", ["thoracic-extension-roller", "cat-cow"], "Quadruped stable", ["Hand behind head", "Rotate elbow to ceiling", "Hips quiet"], ["Hips shifting", "Lumbar extending", "Fast reps"]],
      ["side-lying-windmill", "Side-Lying Windmill", "open-book-stretch", "90-90-breathing-drill", ["wall-angels", "thread-the-needle"], "Side-lying knee support", ["Both knees bent", "Top hand traces arc overhead", "Follow thumb with eyes"], ["Lumbar arching", "Forcing hand to floor behind", "Straight legs unstable"]],
      ["standing-spine-wave", "Standing Spine Wave", "segmental-cat-cow", "cat-cow-flow", ["jefferson-curl", "down-dog-prep"], "Standing balance", ["Roll down vertebra by vertebra", "Soft knees at bottom", "Reverse up slowly"], ["Bending knees only at bottom", "Rushing wave", "Dizziness—reduce range"]],
      ["bench-t-spine-stretch", "Bench T-Spine Stretch", "prayer-stretch-tspine", "thoracic-extension-roller", ["lat-stretch-wall", "dead-hang-prep"], "Bench or box available", ["Elbows on bench", "Sit hips back", "Drive chest through"], ["Lumbar hyperextension", "Elbows too wide", "Neck cranked up"]],
    ],
  },
  {
    sub: "Shoulder Mobility",
    exercises: [
      ["band-pull-apart", "Band Pull-Apart", "ytw", "wall-angels", ["face-pull", "band-external-rotation"], "Band at chest height", ["Pull to sternum", "Squeeze shoulder blades", "Control return"], ["Shrugging", "Hyperextending lumbar", "Band too heavy"]],
      ["band-shoulder-cars", "Band Assisted Shoulder CARs", "shoulder-cars", "wall-slide", ["band-pull-apart", "scap-push-up"], "Light band tension", ["Band supports arm weight", "Slow circles", "No rib flare"], ["Band too thick", "Trunk lean", "Painful elevation"]],
      ["scap-push-up", "Scap Push-Up", "push-up", "wall-slide", ["scapular-activation-series", "band-pull-apart"], "Plank position tolerance", ["Arms straight", "Only shoulder blades move", "Protract and retract"], ["Bending elbows", "Hips sagging", "Neck jutting"]],
      ["dead-hang-prep", "Dead Hang Prep", "scap-pull-up", "lat-stretch-wall", ["band-pull-apart", "face-pull"], "Overhead tolerance", ["Shoulders engaged not fully relaxed", "Short hangs 10-20s", "Grip comfortable"], ["Dropping into lax hang", "Painful impingement ignored", "Too long too soon"]],
      ["lat-stretch-wall", "Lat Stretch at Wall", "dead-hang-prep", "foam-roll-lats", ["bench-t-spine-stretch", "down-dog-prep"], "Wall space", ["Hinge at hips", "Hand on wall overhead", "Breathe into side"], ["Lumbar flexion", "Shrugging shoulder", "Rotating trunk"]],
      ["cross-body-stretch", "Cross-Body Shoulder Stretch", "sleeper-stretch", "band-external-rotation", ["face-pull", "wall-slide"], "Pain-free horizontal adduction", ["Pull arm across chest", "Keep shoulder down", "30s hold"], ["Shrugging", "Rotating trunk", "Forcing painful ROM"]],
      ["sleeper-stretch", "Sleeper Stretch", "cross-body-stretch", "band-internal-rotation", ["rotator-cuff-internal-rotation", "wall-slide"], "Side-lying shoulder down", ["Elbow at 90°", "Gentle internal rotation", "Do not force"], ["Scapula lifting", "Hand on wrist cranking", "Painful IR forcing"]],
      ["wall-walk-prep", "Wall Walk Prep", "handstand-push-up", "dead-hang-prep", ["pike-push-up", "scap-push-up"], "Wall handstand comfort", ["Walk feet up wall slowly", "Ribs down", "Short holds"], ["Lumbar hyperextension", "Looking away from wall", "Fatigued shoulders"]],
      ["ytw", "Y-T-W Raises", "prone-y-raise", "band-pull-apart", ["scapular-activation-series", "face-pull"], "Prone or incline bench", ["Thumbs up", "Lift from shoulder blade", "Pause each position"], ["Shrugging", "Momentum swing", "Too heavy load"]],
      ["prone-y-raise", "Prone Y Raise", "ytw", "prone-hip-extension-hold", ["band-pull-apart", "wall-angels"], "Prone tolerance", ["Arms at 30° Y", "Lift without lumbar extension", "Control lowering"], ["Hyperextending lumbar", "Bending elbows", "Shrugging"]],
    ],
  },
  {
    sub: "Neck",
    exercises: [
      ["chin-tuck", "Chin Tuck", "neck-cars", "upper-trap-stretch", ["wall-angels", "cervical-rotation-mob"], "No acute cervical injury", ["Slide chin straight back", "Hold 3-5s", "Keep eyes level"], ["Looking down", "Forcing double chin hard", "Holding breath"]],
      ["upper-trap-stretch", "Upper Trap Stretch", "chin-tuck", "levator-scap-stretch", ["neck-cars", "band-pull-apart"], "Shoulder down first", ["Ear to shoulder gently", "Opposite hand behind back", "30s hold"], ["Shrugging into stretch", "Rotating head aggressively", "Painful nerve symptoms"]],
      ["levator-scap-stretch", "Levator Scapulae Stretch", "upper-trap-stretch", "chin-tuck", ["cervical-rotation-mob", "thread-the-needle"], "Seated support", ["Nose toward armpit angle", "Gentle hand assist", "Shoulder down"], ["Cranking head", "Pain radiating to arm", "Bouncing stretch"]],
      ["cervical-rotation-mob", "Cervical Rotation Mobilization", "chin-tuck", "neck-cars", ["upper-trap-stretch", "open-book-stretch"], "Chin tuck standard", ["Rotate slowly each side", "Stay tall", "Pause at end"], ["Rotating through pain", "Shrugging", "Fast oscillations"]],
      ["prone-cervical-extension-iso", "Prone Cervical Extension Isometric", "chin-tuck", "neck-cars", ["wall-angels", "dead-hang-prep"], "Prone tolerance", ["Lift head 1 inch", "Hold 5-10s", "Eyes down"], ["Hyperextending cervical", "Max height", "High rep fatigue"]],
      ["seated-neck-retraction", "Seated Neck Retraction", "chin-tuck", "upper-trap-stretch", ["wall-slide", "band-pull-apart"], "Seated posture", ["Retract without looking down", "Hold 5s", "Relax jaw"], ["Looking down", "Tensing jaw", "Shrugging"]],
    ],
  },
  {
    sub: "Wrist",
    exercises: [
      ["wrist-circles", "Wrist Circles", "wrist-cars", "quadruped-wrist-prep", ["forearm-wall-stretch", "dead-hang-prep"], "Pain-free circles", ["Slow circles both directions", "Relaxed fingers", "Stop before pain"], ["Grinding painful range", "Speed", "Collapsing into compression"]],
      ["quadruped-wrist-prep", "Quadruped Wrist Prep", "wrist-circles", "bear-crawl-prep", ["push-up", "forearm-wall-stretch"], "Quadruped tolerance", ["Rock forward over wrists", "Fingers spread", "Small ranges"], ["Collapsing", "Max extension day one", "Ignoring tingling"]],
      ["forearm-wall-stretch", "Forearm Wall Stretch", "wrist-circles", "prayer-stretch-forearm", ["quadruped-wrist-prep", "dead-hang-prep"], "Wall available", ["Arm straight palm up/down", "Shoulder down", "30s each"], ["Shrugging", "Elbow bent", "Nerve symptoms"]],
      ["prayer-stretch-forearm", "Prayer Stretch Forearm", "forearm-wall-stretch", "wrist-cars", ["quadruped-wrist-prep", "push-up"], "Hands together comfort", ["Palms together lower slowly", "Elbows apart", "Hold gentle"], ["Forcing palms to floor", "Thumb pain ignored", "Bouncing"]],
      ["forearm-pronation-supination", "Forearm Pronation Supination", "elbow-cars", "wrist-cars", ["band-external-rotation", "dead-hang-prep"], "Elbow at 90°", ["Rotate palm up and down", "Upper arm still", "Control tempo"], ["Elbow drifting", "Shrugging", "Fast reps"]],
      ["finger-extension-band", "Finger Extension Band", "wrist-circles", "dead-hang-prep", ["forearm-wall-stretch", "bear-crawl-prep"], "Band on fingers", ["Open hand against band", "Squeeze open", "Avoid cramping"], ["Too heavy band", "Elbow moving", "High fatigue before training"]],
    ],
  },
  {
    sub: "Recovery",
    exercises: [
      ["recovery-walk", "Recovery Walk", "nasal-breathing-walk", "legs-up-wall", ["parasympathetic-breathing", "movement-prep"], "Post-session fatigue", ["Easy conversational pace", "Nasal breathing if possible", "10-20 min"], ["Turning into training run", "Mouth-only breathing", "Ignoring pain signals"]],
      ["legs-up-wall", "Legs Up Wall", "recovery-walk", "parasympathetic-breathing", ["90-90-breathing-drill", "supine-breathing-hold"], "Wall space", ["Hips close to wall", "Relax arms", "5-10 min"], ["Neck tension", "Forcing legs straight if hamstring pull", "Doing before acute injury check"]],
      ["box-breathing-recovery", "Box Breathing Recovery", "parasympathetic-breathing", "recovery-walk", ["legs-up-wall", "diaphragmatic-breathing"], "Post high arousal", ["4-4-4-4 cadence", "Eyes closed optional", "5-10 rounds"], ["Over-breathing", "Dizziness ignored", "Replacing sleep"]],
      ["supine-pelvic-reset", "Supine Pelvic Reset", "90-90-breathing-drill", "diaphragmatic-breathing", ["glute-bridge", "legs-up-wall"], "Supine comfort", ["Posterior tilt on exhale", "Neutral on inhale", "Slow cycles"], ["Forcing tilt", "Hamstring cramping", "Rushing breath"]],
      ["gentle-flow-reset", "Gentle Flow Reset", "cat-cow-flow", "childs-pose-rock", ["recovery-walk", "worlds-greatest-stretch"], "Low fatigue state", ["Cat-cow to child flow", "No forcing ROM", "5 min"], ["Training through flow", "Painful positions", "Skipping breathing"]],
      ["calf-flush-walk", "Calf Flush Walk", "recovery-walk", "calf-stretch", ["foam-roll-calves", "ankle-cars"], "Post calf loading", ["Easy walk on balls of feet", "Relaxed arms", "5-10 min"], ["Sprinting", "Ignoring sharp calf pain", "Replacing hydration sleep"]],
      ["shoulder-decompression-breath", "Shoulder Decompression Breath", "band-pull-apart", "parasympathetic-breathing", ["dead-hang-prep", "wall-slide"], "Overhead sensitivity OK", ["Reach long on exhale", "Ribs down", "8-10 breaths"], ["Hyperextending lumbar", "Painful elevation", "Heavy band work same session"]],
      ["hip-flexor-recovery-stretch", "Hip Flexor Recovery Stretch", "half-kneeling-hip-flexor-mob", "couch-stretch-prep", ["recovery-walk", "90-90-hip-switch"], "No acute hip flexor strain", ["Long easy holds", "Glute on back leg", "60-90s"], ["Aggressive bounce", "Knee pain", "Cold static before sprint"]],
    ],
  },
  {
    sub: "Reset Drills",
    exercises: [
      ["movement-reset-flow", "Movement Reset Flow", "gentle-flow-reset", "movement-prep", ["cat-cow-flow", "worlds-greatest-stretch"], "Between training blocks", ["5 min low intensity", "Nasal breathing", "Full body"], ["High heart rate", "Skipping when fatigued", "Replacing main prep"]],
      ["posture-reset-stand", "Posture Reset Stand", "chin-tuck", "wall-angels", ["movement-prep", "nasal-breathing-walk"], "Standing space", ["Ribs over pelvis", "Chin tuck light", "10 breaths"], ["Military arch forcing", "Holding breath", "Static only all day"]],
      ["nervous-system-walk-reset", "Nervous System Walk Reset", "recovery-walk", "nasal-breathing-walk", ["parasympathetic-breathing", "session-close-breath"], "Outdoor or treadmill", ["Slow walk nasal breath", "No music optional", "10 min"], ["Phone scrolling", "Caffeine stacked", "Walk too fast"]],
      ["session-close-breath", "Session Close Breath", "box-breathing-recovery", "parasympathetic-breathing", ["recovery-walk", "legs-up-wall"], "End of session", ["3 long exhales", "Scan body tension", "Transition to day"], ["Skipping cooldown", "Immediate sitting", "No hydration"]],
    ],
  },
];

// Extra exercises to reach anchors that sections reference
const EXTRA_IDS = new Set(SECTIONS.flatMap((s) => s.exercises.map((e) => e[0])));

function emitExercise([id, name, prog, reg, alts, prereq, cues, mistakes], sub) {
  const altsArr = Array.isArray(alts) ? alts : [alts];
  const joint =
    sub.includes("Ankle") || sub.includes("Foot")
      ? { ankle: "low", knee: "low" }
      : sub.includes("Shoulder")
        ? { shoulder: "low", lowerBack: "low" }
        : sub.includes("Neck")
          ? { shoulder: "low" }
          : sub.includes("Hip")
            ? { hip: "low", knee: "low" }
            : { knee: "low", lowerBack: "low" };

  const equip =
    sub === "Soft Tissue"
      ? id.includes("lacrosse")
        ? ["none"]
        : ["none"]
      : sub === "Breathing" || sub === "Recovery" || sub === "Reset Drills"
        ? ["none"]
        : id.includes("band") || id.includes("miniband") || id.includes("monster") || id.includes("lateral-band")
          ? ["none"]
          : ["bodyweight"];

  const dbCat =
    sub === "Recovery" || sub === "Reset Drills" ? "recovery" : "movement_prep";

  const painArea =
    joint.shoulder !== undefined
      ? "shoulder"
      : joint.ankle !== undefined && sub.includes("Foot")
        ? "ankle"
        : joint.hip !== undefined
          ? "hip"
          : "knee";

  return `  batch1Exercise({
    id: "${id}",
    name: "${name}",
    subcategory: "${sub}",
    databaseCategory: "${dbCat}",
    movementPattern: "${sub === "Breathing" ? "breathe" : sub === "Activation" || sub === "Dynamic Warm-up" ? "locomotion" : "mobility"}",
    equipment: ${JSON.stringify(equip)},
    primaryMuscles: ${JSON.stringify(sub.includes("Shoulder") ? ["shoulders"] : sub.includes("Foot") || sub.includes("Ankle") ? ["calves"] : sub.includes("Neck") ? ["shoulders"] : sub.includes("Hip") ? ["glutes", "hip_flexors"] : sub.includes("Thoracic") ? ["back"] : ["core"])},
    secondaryMuscles: ${JSON.stringify(sub.includes("Hip") ? ["core"] : sub.includes("Shoulder") ? ["back"] : ["hip_flexors"])},
    contraindications: ${JSON.stringify(painArea === "shoulder" && sub === "Neck" ? ["shoulder"] : [painArea])},
    progressions: ${JSON.stringify([prog])},
    regressions: ${JSON.stringify([reg])},
    alternatives: ${JSON.stringify(altsArr.length >= 2 ? altsArr : [...altsArr, reg, prog])},
    prerequisites: ${JSON.stringify([prereq])},
    coachingCues: ${JSON.stringify(cues)},
    commonMistakes: ${JSON.stringify(mistakes)},
    jointStress: ${JSON.stringify(joint)},
    painSwap: { area: "${painArea}", swapTo: "${reg}" },
    equipmentSwap: ${JSON.stringify(equip[0] === "none" ? "No band or roller: use manual stretch or isometric from graph" : "No equipment: use bodyweight regression from graph")},
    fatigueCost: ${sub === "Soft Tissue" ? 6 : sub === "Dynamic Warm-up" ? 14 : 8},
    recoveryCost: ${sub === "Recovery" || sub === "Reset Drills" ? 2 : 3},
  })`;
}

const blocks = SECTIONS.map(
  (section) =>
    `  // ── ${section.sub} (${section.exercises.length}) ──\n` +
    section.exercises.map((e) => emitExercise(e, section.sub)).join(",\n")
);

const header = `/**
 * ATHLETE Master Exercise Database — Batch 1: Movement Prep & Recovery
 * 120 curated exercises. Run build to materialize.
 */
import { batch1Exercise } from "../data/exercises/batches/batch1/authoring";
import type { CompactExerciseInput } from "../types/masterExercise";

export function getBatch1Exercises(): CompactExerciseInput[] {
  return BATCH1_EXERCISES;
}

const BATCH1_EXERCISES: CompactExerciseInput[] = [
`;

const footer = `
];
`;

fs.writeFileSync(OUT, header + blocks.join(",\n") + footer);
const count = SECTIONS.reduce((n, s) => n + s.exercises.length, 0);
console.log(`Wrote ${count} exercises to ${OUT}`);
