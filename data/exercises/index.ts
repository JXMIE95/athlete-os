/** AUTO-GENERATED — run: npx tsx scripts/build-exercise-database.ts */
import type { MasterExercise } from "../../types/masterExercise";
import type { Exercise } from "../../types/exercise";
import { mastersToExerciseRecord } from "./_masterBuilder";

import { highBarSquat } from "./entries/lower_body/high-bar-squat";
import { lowBarSquat } from "./entries/lower_body/low-bar-squat";
import { frontSquat } from "./entries/lower_body/front-squat";
import { gobletSquat } from "./entries/lower_body/goblet-squat";
import { pausedSquat } from "./entries/lower_body/paused-squat";
import { boxSquat } from "./entries/lower_body/box-squat";
import { trapBarDeadlift } from "./entries/lower_body/trap-bar-deadlift";
import { conventionalDeadlift } from "./entries/lower_body/conventional-deadlift";
import { sumoDeadlift } from "./entries/lower_body/sumo-deadlift";
import { romanianDeadlift } from "./entries/lower_body/romanian-deadlift";
import { singleLegRdl } from "./entries/lower_body/single-leg-rdl";
import { barbellHipThrust } from "./entries/lower_body/barbell-hip-thrust";
import { benchPress } from "./entries/upper_body/bench-press";
import { floorPress } from "./entries/upper_body/floor-press";
import { overheadPress } from "./entries/upper_body/overhead-press";
import { pushPress } from "./entries/upper_body/push-press";
import { landminePress } from "./entries/upper_body/landmine-press";
import { pullUp } from "./entries/upper_body/pull-up";
import { barbellRow } from "./entries/upper_body/barbell-row";
import { chestSupportedRow } from "./entries/upper_body/chest-supported-row";
import { invertedRow } from "./entries/upper_body/inverted-row";
import { rearFootElevatedSplitSquat } from "./entries/lower_body/rear-foot-elevated-split-squat";
import { splitSquat } from "./entries/lower_body/split-squat";
import { walkingLunge } from "./entries/lower_body/walking-lunge";
import { stepUp } from "./entries/lower_body/step-up";
import { pushUp } from "./entries/upper_body/push-up";
import { dips } from "./entries/upper_body/dips";
import { zercherSquat } from "./entries/lower_body/zercher-squat";
import { aSkip } from "./entries/speed/a-skip";
import { bSkip } from "./entries/speed/b-skip";
import { wicketRun } from "./entries/speed/wicket-run";
import { wallDrill } from "./entries/speed/wall-drill";
import { fallingStart } from "./entries/speed/falling-start";
import { ex3PointStart } from "./entries/speed/3-point-start";
import { blockStart } from "./entries/speed/block-start";
import { accelerationSprint } from "./entries/speed/acceleration-sprint";
import { ex10mSprint } from "./entries/speed/10m-sprint";
import { ex20mSprint } from "./entries/speed/20m-sprint";
import { ex30mSprint } from "./entries/speed/30m-sprint";
import { maxVelocitySprint } from "./entries/speed/max-velocity-sprint";
import { flyingSprint } from "./entries/speed/flying-sprint";
import { buildUpSprint } from "./entries/conditioning/build-up-sprint";
import { resistedSprint } from "./entries/speed/resisted-sprint";
import { sledSprint } from "./entries/speed/sled-sprint";
import { decelerationDrill } from "./entries/speed/deceleration-drill";
import { brakingSprint } from "./entries/speed/braking-sprint";
import { stopAndGoSprint } from "./entries/speed/stop-and-go-sprint";
import { ex90DegreeCod } from "./entries/speed/90-degree-cod";
import { ex505Cod } from "./entries/speed/505-cod";
import { proShuttle } from "./entries/speed/pro-shuttle";
import { tempoSprint } from "./entries/conditioning/tempo-sprint";
import { boxJump } from "./entries/power/box-jump";
import { depthJump } from "./entries/power/depth-jump";
import { squatJump } from "./entries/power/squat-jump";
import { countermovementJump } from "./entries/power/countermovement-jump";
import { broadJump } from "./entries/power/broad-jump";
import { singleLegHop } from "./entries/power/single-leg-hop";
import { lateralBound } from "./entries/power/lateral-bound";
import { skaterHop } from "./entries/power/skater-hop";
import { tuckJump } from "./entries/power/tuck-jump";
import { hurdleHop } from "./entries/power/hurdle-hop";
import { continuousHurdleHop } from "./entries/power/continuous-hurdle-hop";
import { lateralHurdleHop } from "./entries/power/lateral-hurdle-hop";
import { bounds } from "./entries/power/bounds";
import { alternatingBound } from "./entries/power/alternating-bound";
import { singleLegBound } from "./entries/power/single-leg-bound";
import { pogoHop } from "./entries/power/pogo-hop";
import { reactiveHop } from "./entries/power/reactive-hop";
import { reactiveBoxJump } from "./entries/power/reactive-box-jump";
import { dropLanding } from "./entries/power/drop-landing";
import { stickLanding } from "./entries/power/stick-landing";
import { singleLegLanding } from "./entries/power/single-leg-landing";
import { altitudeLanding } from "./entries/power/altitude-landing";
import { depthDrop } from "./entries/power/depth-drop";
import { approachJump } from "./entries/power/approach-jump";
import { hurdleJump } from "./entries/power/hurdle-jump";
import { worldsGreatestStretch } from "./entries/movement_prep/worlds-greatest-stretch";
import { atgSplitSquat } from "./entries/movement_prep/atg-split-squat";
import { loadedAtgSplitSquat } from "./entries/movement_prep/loaded-atg-split-squat";
import { ex9090HipSwitch } from "./entries/movement_prep/90-90-hip-switch";
import { seated9090 } from "./entries/movement_prep/seated-90-90";
import { ex9090PigeonLift } from "./entries/movement_prep/90-90-pigeon-lift";
import { hipCars } from "./entries/movement_prep/hip-cars";
import { shoulderCars } from "./entries/movement_prep/shoulder-cars";
import { ankleCars } from "./entries/movement_prep/ankle-cars";
import { couchStretch } from "./entries/recovery/couch-stretch";
import { halfKneelingHipFlexor } from "./entries/movement_prep/half-kneeling-hip-flexor";
import { pigeonPoseLoaded } from "./entries/movement_prep/pigeon-pose-loaded";
import { cossackSquat } from "./entries/lower_body/cossack-squat";
import { deepSquatHold } from "./entries/movement_prep/deep-squat-hold";
import { tSpineRotation } from "./entries/movement_prep/t-spine-rotation";
import { thoracicWindmill } from "./entries/movement_prep/thoracic-windmill";
import { jeffersonCurl } from "./entries/lower_body/jefferson-curl";
import { endRangeLiftOff } from "./entries/movement_prep/end-range-lift-off";
import { hipAirplane } from "./entries/movement_prep/hip-airplane";
import { passiveToActiveHip } from "./entries/movement_prep/passive-to-active-hip";
import { ankleMobilityWall } from "./entries/movement_prep/ankle-mobility-wall";
import { proneSplitSquat } from "./entries/lower_body/prone-split-squat";
import { frogStretch } from "./entries/recovery/frog-stretch";
import { squatToStand } from "./entries/movement_prep/squat-to-stand";
import { movementPrep } from "./entries/movement_prep/movement-prep";
import { upperBodyPrep } from "./entries/movement_prep/upper-body-prep";
import { assaultBike } from "./entries/conditioning/assault-bike";
import { assaultBikeZone2 } from "./entries/conditioning/assault-bike-zone2";
import { assaultBikeInterval } from "./entries/conditioning/assault-bike-interval";
import { zone2Run } from "./entries/conditioning/zone2-run";
import { tempoRun } from "./entries/conditioning/tempo-run";
import { fartlekRun } from "./entries/conditioning/fartlek-run";
import { sprintInterval3030 } from "./entries/conditioning/sprint-interval-30-30";
import { sprintInterval20s } from "./entries/conditioning/sprint-interval-20s";
import { hillSprintInterval } from "./entries/conditioning/hill-sprint-interval";
import { run400mRepeat } from "./entries/conditioning/run-400m-repeat";
import { run800mTempo } from "./entries/conditioning/run-800m-tempo";
import { rowerZone2 } from "./entries/conditioning/rower-zone2";
import { rowerInterval } from "./entries/conditioning/rower-interval";
import { skiErgZone2 } from "./entries/conditioning/ski-erg-zone2";
import { skiErgInterval } from "./entries/conditioning/ski-erg-interval";
import { bikeZone2 } from "./entries/conditioning/bike-zone2";
import { bikeInterval } from "./entries/conditioning/bike-interval";
import { sledPushConditioning } from "./entries/conditioning/sled-push-conditioning";
import { prowlerPush } from "./entries/conditioning/prowler-push";
import { inclineWalkZone2 } from "./entries/conditioning/incline-walk-zone2";
import { tempoSprintConditioning } from "./entries/conditioning/tempo-sprint-conditioning";
import { circuitFarmerWalk } from "./entries/conditioning/circuit-farmer-walk";
import { mixedModalConditioning } from "./entries/conditioning/mixed-modal-conditioning";
import { swimErgZone2 } from "./entries/conditioning/swim-erg-zone2";
import { farmerCarry } from "./entries/conditioning/farmer-carry";
import { suitcaseCarry } from "./entries/core/suitcase-carry";
import { frontRackCarry } from "./entries/core/front-rack-carry";
import { overheadCarry } from "./entries/core/overhead-carry";
import { waiterCarry } from "./entries/core/waiter-carry";
import { crossBodyCarry } from "./entries/core/cross-body-carry";
import { zercherCarry } from "./entries/core/zercher-carry";
import { yokeCarry } from "./entries/conditioning/yoke-carry";
import { backwardSledDrag } from "./entries/conditioning/backward-sled-drag";
import { forwardSledDrag } from "./entries/conditioning/forward-sled-drag";
import { sledMarch } from "./entries/conditioning/sled-march";
import { rackMarch } from "./entries/core/rack-march";
import { kbFrontRackMarch } from "./entries/core/kb-front-rack-march";
import { singleArmOverheadMarch } from "./entries/core/single-arm-overhead-march";
import { trapBarCarry } from "./entries/conditioning/trap-bar-carry";
import { sandbagCarry } from "./entries/conditioning/sandbag-carry";
import { deadBug } from "./entries/core/dead-bug";
import { hollowHold } from "./entries/core/hollow-hold";
import { plank } from "./entries/core/plank";
import { sidePlank } from "./entries/core/side-plank";
import { abWheelRollout } from "./entries/core/ab-wheel-rollout";
import { pallofPress } from "./entries/core/pallof-press";
import { antiRotationHold } from "./entries/core/anti-rotation-hold";
import { copenhagenPlank } from "./entries/core/copenhagen-plank";
import { birdDog } from "./entries/core/bird-dog";
import { bearCrawl } from "./entries/core/bear-crawl";
import { stirThePot } from "./entries/core/stir-the-pot";
import { halfKneelingChop } from "./entries/core/half-kneeling-chop";
import { landmineRotation } from "./entries/core/landmine-rotation";
import { cableChop } from "./entries/movement_prep/cable-chop";
import { suitcaseDeadlift } from "./entries/lower_body/suitcase-deadlift";
import { rkcPlank } from "./entries/core/rkc-plank";
import { crawlingPlank } from "./entries/core/crawling-plank";
import { hangingKneeRaise } from "./entries/core/hanging-knee-raise";
import { reversePlankMarch } from "./entries/core/reverse-plank-march";
import { obliqueSqueeze } from "./entries/core/oblique-squeeze";
import { bandPallofPress } from "./entries/core/band-pallof-press";
import { weightedPlank } from "./entries/core/weighted-plank";
import { tibialisRaise } from "./entries/movement_prep/tibialis-raise";
import { tibialisWallSit } from "./entries/movement_prep/tibialis-wall-sit";
import { soleusRaise } from "./entries/movement_prep/soleus-raise";
import { copenhagenAdduction } from "./entries/movement_prep/copenhagen-adduction";
import { copenhagenEccentric } from "./entries/movement_prep/copenhagen-eccentric";
import { copenhagenDynamic } from "./entries/core/copenhagen-dynamic";
import { rotatorCuffExternalRotation } from "./entries/upper_body/rotator-cuff-external-rotation";
import { rotatorCuffInternalRotation } from "./entries/movement_prep/rotator-cuff-internal-rotation";
import { bandExternalRotation } from "./entries/upper_body/band-external-rotation";
import { bandPullApart } from "./entries/movement_prep/band-pull-apart";
import { facePull } from "./entries/upper_body/face-pull";
import { ytw } from "./entries/upper_body/ytw";
import { neckIsoFlexion } from "./entries/core/neck-iso-flexion";
import { neckIsoExtension } from "./entries/core/neck-iso-extension";
import { neckIsoLateral } from "./entries/core/neck-iso-lateral";
import { achillesIsometric } from "./entries/movement_prep/achilles-isometric";
import { soleusIsometric } from "./entries/movement_prep/soleus-isometric";
import { patellarIsometric } from "./entries/movement_prep/patellar-isometric";
import { spanishSquat } from "./entries/movement_prep/spanish-squat";
import { scapPushUp } from "./entries/movement_prep/scap-push-up";
import { scapPullUp } from "./entries/upper_body/scap-pull-up";
import { wallSlide } from "./entries/movement_prep/wall-slide";
import { footIntrinsicRaise } from "./entries/movement_prep/foot-intrinsic-raise";
import { singleLegBalance } from "./entries/movement_prep/single-leg-balance";
import { ankleInversionEversion } from "./entries/movement_prep/ankle-inversion-eversion";
import { medicineBallSlam } from "./entries/power/medicine-ball-slam";
import { kbSwing } from "./entries/power/kb-swing";
import { kbClean } from "./entries/power/kb-clean";
import { kbSnatch } from "./entries/power/kb-snatch";
import { turkishGetUp } from "./entries/speed/turkish-get-up";
import { cleanPull } from "./entries/power/clean-pull";
import { hangClean } from "./entries/power/hang-clean";
import { powerClean } from "./entries/power/power-clean";
import { medBallChestPass } from "./entries/power/med-ball-chest-pass";
import { medicineBallRotationalThrow } from "./entries/power/medicine-ball-rotational-throw";
import { medBallScoopToss } from "./entries/power/med-ball-scoop-toss";
import { lateralShuffleToSprint } from "./entries/speed/lateral-shuffle-to-sprint";
import { proAgilityShuttle } from "./entries/speed/pro-agility-shuttle";
import { tDrill } from "./entries/speed/t-drill";
import { reactiveShuffle } from "./entries/speed/reactive-shuffle";
import { trapBarJump } from "./entries/power/trap-bar-jump";
import { kbGobletClean } from "./entries/power/kb-goblet-clean";
import { wallBall } from "./entries/power/wall-ball";
import { rotationalSlam } from "./entries/power/rotational-slam";
import { overheadMedBallThrow } from "./entries/power/overhead-med-ball-throw";
import { lateralShuffleCod } from "./entries/speed/lateral-shuffle-cod";
import { hurdleStepover } from "./entries/speed/hurdle-stepover";
import { sandbagClean } from "./entries/power/sandbag-clean";
import { marchSkip } from "./entries/speed/march-skip";
import { sitToStand } from "./entries/lower_body/sit-to-stand";
import { frontFootElevatedSplitSquat } from "./entries/lower_body/front-foot-elevated-split-squat";
import { overheadSquat } from "./entries/lower_body/overhead-squat";
import { andersonSquat } from "./entries/lower_body/anderson-squat";
import { cyclistSquat } from "./entries/movement_prep/cyclist-squat";
import { hipHingeDowel } from "./entries/movement_prep/hip-hinge-dowel";
import { gluteBridge } from "./entries/lower_body/glute-bridge";
import { kettlebellDeadlift } from "./entries/lower_body/kettlebell-deadlift";
import { goodMorning } from "./entries/movement_prep/good-morning";
import { snatchGripDeadlift } from "./entries/lower_body/snatch-grip-deadlift";
import { deficitDeadlift } from "./entries/lower_body/deficit-deadlift";
import { bStanceRdl } from "./entries/lower_body/b-stance-rdl";
import { singleLegHipThrust } from "./entries/lower_body/single-leg-hip-thrust";
import { nordicCurl } from "./entries/movement_prep/nordic-curl";
import { sliderHamstringCurl } from "./entries/movement_prep/slider-hamstring-curl";
import { wallPushUp } from "./entries/upper_body/wall-push-up";
import { inclinePushUp } from "./entries/upper_body/incline-push-up";
import { tempoPushUp } from "./entries/upper_body/tempo-push-up";
import { feetElevatedPushUp } from "./entries/upper_body/feet-elevated-push-up";
import { halfKneelingLandminePress } from "./entries/upper_body/half-kneeling-landmine-press";
import { ringPushUp } from "./entries/upper_body/ring-push-up";
import { weightedPushUp } from "./entries/upper_body/weighted-push-up";
import { plyometricPushUp } from "./entries/power/plyometric-push-up";
import { singleArmPushUp } from "./entries/upper_body/single-arm-push-up";
import { handstandPushUp } from "./entries/upper_body/handstand-push-up";
import { bandAssistedPullUp } from "./entries/upper_body/band-assisted-pull-up";
import { chinUp } from "./entries/upper_body/chin-up";
import { pendlayRow } from "./entries/upper_body/pendlay-row";
import { weightedPullUp } from "./entries/upper_body/weighted-pull-up";
import { chestToBarPullUp } from "./entries/upper_body/chest-to-bar-pull-up";
import { muscleUp } from "./entries/upper_body/muscle-up";
import { singleArmRow } from "./entries/upper_body/single-arm-row";
import { meadowsRow } from "./entries/upper_body/meadows-row";
import { archerPullUp } from "./entries/upper_body/archer-pull-up";
import { ropeClimb } from "./entries/upper_body/rope-climb";
import { hangPowerPosition } from "./entries/power/hang-power-position";
import { hangSnatch } from "./entries/power/hang-snatch";
import { powerSnatch } from "./entries/power/power-snatch";
import { pushJerk } from "./entries/power/push-jerk";
import { splitJerk } from "./entries/power/split-jerk";
import { squatClean } from "./entries/power/squat-clean";
import { squatSnatch } from "./entries/power/squat-snatch";
import { snatchPull } from "./entries/power/snatch-pull";
import { overheadYokeWalk } from "./entries/core/overhead-yoke-walk";
import { dragonFlag } from "./entries/core/dragon-flag";
import { catCow } from "./entries/core/cat-cow";
import { couchStretchPrep } from "./entries/movement_prep/couch-stretch-prep";
import { recoveryWalk } from "./entries/conditioning/recovery-walk";
import { eccentricCalfRaise } from "./entries/movement_prep/eccentric-calf-raise";
import { assistedNordicCurl } from "./entries/movement_prep/assisted-nordic-curl";
import { boxBreathingRecovery } from "./entries/recovery/box-breathing-recovery";
import { foamRollQuads } from "./entries/movement_prep/foam-roll-quads";
import { legsUpWall } from "./entries/recovery/legs-up-wall";
import { diaphragmaticBreathing } from "./entries/movement_prep/diaphragmatic-breathing";
import { boxBreathing } from "./entries/movement_prep/box-breathing";
import { crocodileBreathing } from "./entries/movement_prep/crocodile-breathing";
import { ex9090BreathingDrill } from "./entries/movement_prep/90-90-breathing-drill";
import { wallBreathingBridge } from "./entries/movement_prep/wall-breathing-bridge";
import { foamRollHamstrings } from "./entries/movement_prep/foam-roll-hamstrings";
import { foamRollGlutes } from "./entries/movement_prep/foam-roll-glutes";
import { foamRollTSpine } from "./entries/movement_prep/foam-roll-t-spine";
import { foamRollLats } from "./entries/movement_prep/foam-roll-lats";
import { foamRollCalves } from "./entries/movement_prep/foam-roll-calves";
import { lacrosseBallFoot } from "./entries/movement_prep/lacrosse-ball-foot";
import { lacrosseBallPiriformis } from "./entries/movement_prep/lacrosse-ball-piriformis";
import { minibandGluteBridge } from "./entries/movement_prep/miniband-glute-bridge";
import { minibandClamshell } from "./entries/movement_prep/miniband-clamshell";
import { minibandMonsterWalk } from "./entries/movement_prep/miniband-monster-walk";
import { minibandLateralWalk } from "./entries/movement_prep/miniband-lateral-walk";
import { gluteBridgeMarch } from "./entries/movement_prep/glute-bridge-march";
import { scapularActivationSeries } from "./entries/movement_prep/scapular-activation-series";
import { inchworm } from "./entries/movement_prep/inchworm";
import { catCowFlow } from "./entries/movement_prep/cat-cow-flow";
import { quadrupedRockBack } from "./entries/movement_prep/quadruped-rock-back";
import { contralateralMarch } from "./entries/movement_prep/contralateral-march";
import { ipsilateralMarch } from "./entries/movement_prep/ipsilateral-march";
import { ankleBouncePrep } from "./entries/movement_prep/ankle-bounce-prep";
import { hipFlexorBandActivation } from "./entries/movement_prep/hip-flexor-band-activation";
import { standingHipFlexorMarch } from "./entries/movement_prep/standing-hip-flexor-march";
import { thoracicExtensionRoller } from "./entries/movement_prep/thoracic-extension-roller";
import { openBookStretch } from "./entries/movement_prep/open-book-stretch";
import { dowelOverheadSquatScreen } from "./entries/movement_prep/dowel-overhead-squat-screen";
import { lateralLungePrep } from "./entries/movement_prep/lateral-lunge-prep";
import { singleLegBalancePrep } from "./entries/movement_prep/single-leg-balance-prep";
import { powerSkipPrep } from "./entries/movement_prep/power-skip-prep";
import { touchdownSkipPrep } from "./entries/movement_prep/touchdown-skip-prep";
import { breathingLadderWarmup } from "./entries/movement_prep/breathing-ladder-warmup";
import { nasalBreathingWalk } from "./entries/movement_prep/nasal-breathing-walk";
import { proneHipExtensionHold } from "./entries/movement_prep/prone-hip-extension-hold";
import { proneYRaise } from "./entries/movement_prep/prone-y-raise";
import { bandedHipDistraction } from "./entries/movement_prep/banded-hip-distraction";
import { walkoutPlank } from "./entries/movement_prep/walkout-plank";
import { monsterWalkForward } from "./entries/movement_prep/monster-walk-forward";
import { lateralBandWalk } from "./entries/movement_prep/lateral-band-walk";
import { supineBreathingHold } from "./entries/movement_prep/supine-breathing-hold";
import { childsPoseRock } from "./entries/movement_prep/childs-pose-rock";
import { toeYoga } from "./entries/movement_prep/toe-yoga";
import { reverseLunge } from "./entries/lower_body/reverse-lunge";
import { forwardLunge } from "./entries/lower_body/forward-lunge";
import { lateralLunge } from "./entries/lower_body/lateral-lunge";
import { curtsyLunge } from "./entries/lower_body/curtsy-lunge";
import { deficitLunge } from "./entries/lower_body/deficit-lunge";
import { barbellReverseLunge } from "./entries/lower_body/barbell-reverse-lunge";
import { dumbbellSplitSquat } from "./entries/lower_body/dumbbell-split-squat";
import { legPress } from "./entries/lower_body/leg-press";
import { hackSquat } from "./entries/lower_body/hack-squat";
import { beltSquat } from "./entries/lower_body/belt-squat";
import { safetyBarSquat } from "./entries/lower_body/safety-bar-squat";
import { pinSquat } from "./entries/lower_body/pin-squat";
import { heelsElevatedSquat } from "./entries/lower_body/heels-elevated-squat";
import { snatchGripSquat } from "./entries/lower_body/snatch-grip-squat";
import { landmineSquat } from "./entries/lower_body/landmine-squat";
import { sissySquat } from "./entries/lower_body/sissy-squat";
import { pistolSquat } from "./entries/lower_body/pistol-squat";
import { assistedPistolSquat } from "./entries/lower_body/assisted-pistol-squat";
import { petersonStepUp } from "./entries/lower_body/peterson-step-up";
import { highBoxStepUp } from "./entries/lower_body/high-box-step-up";
import { lowBoxStepUp } from "./entries/lower_body/low-box-step-up";
import { lateralStepUp } from "./entries/lower_body/lateral-step-up";
import { stepDown } from "./entries/movement_prep/step-down";
import { standingCalfRaise } from "./entries/movement_prep/standing-calf-raise";
import { seatedCalfRaise } from "./entries/lower_body/seated-calf-raise";
import { donkeyCalfRaise } from "./entries/lower_body/donkey-calf-raise";
import { legExtension } from "./entries/lower_body/leg-extension";
import { lyingLegCurl } from "./entries/lower_body/lying-leg-curl";
import { seatedLegCurl } from "./entries/lower_body/seated-leg-curl";
import { gluteHamRaise } from "./entries/movement_prep/glute-ham-raise";
import { reverseHyper } from "./entries/movement_prep/reverse-hyper";
import { backExtension } from "./entries/movement_prep/back-extension";
import { cablePullThrough } from "./entries/lower_body/cable-pull-through";
import { stiffLegDeadlift } from "./entries/lower_body/stiff-leg-deadlift";
import { pausedDeadlift } from "./entries/lower_body/paused-deadlift";
import { rackPull } from "./entries/lower_body/rack-pull";
import { blockPull } from "./entries/lower_body/block-pull";
import { frogPump } from "./entries/lower_body/frog-pump";
import { bandedHipThrust } from "./entries/lower_body/banded-hip-thrust";
import { hipThrustMachine } from "./entries/lower_body/hip-thrust-machine";
import { cableKickback } from "./entries/lower_body/cable-kickback";
import { gluteKickbackMachine } from "./entries/lower_body/glute-kickback-machine";
import { dumbbellHipThrust } from "./entries/lower_body/dumbbell-hip-thrust";
import { landmineRdl } from "./entries/lower_body/landmine-rdl";
import { singleLegGluteBridge } from "./entries/lower_body/single-leg-glute-bridge";
import { singleLegPress } from "./entries/lower_body/single-leg-press";
import { hipAbductionMachine } from "./entries/lower_body/hip-abduction-machine";
import { hipAdductionMachine } from "./entries/lower_body/hip-adduction-machine";
import { pendulumSquat } from "./entries/lower_body/pendulum-squat";
import { tempoBackSquat } from "./entries/lower_body/tempo-back-squat";
import { dumbbellRomanianDeadlift } from "./entries/lower_body/dumbbell-romanian-deadlift";
import { trapBarRdl } from "./entries/lower_body/trap-bar-rdl";
import { barbellWalkingLunge } from "./entries/lower_body/barbell-walking-lunge";
import { smithMachineSquat } from "./entries/lower_body/smith-machine-squat";
import { smithMachineSplitSquat } from "./entries/lower_body/smith-machine-split-squat";
import { closeGripBench } from "./entries/upper_body/close-grip-bench";
import { inclineBenchPress } from "./entries/upper_body/incline-bench-press";
import { declineBenchPress } from "./entries/upper_body/decline-bench-press";
import { inclineDumbbellPress } from "./entries/upper_body/incline-dumbbell-press";
import { dumbbellBenchPress } from "./entries/upper_body/dumbbell-bench-press";
import { dumbbellFly } from "./entries/upper_body/dumbbell-fly";
import { cableFly } from "./entries/upper_body/cable-fly";
import { pecDeck } from "./entries/upper_body/pec-deck";
import { arnoldPress } from "./entries/upper_body/arnold-press";
import { dumbbellShoulderPress } from "./entries/upper_body/dumbbell-shoulder-press";
import { seatedDumbbellPress } from "./entries/upper_body/seated-dumbbell-press";
import { halfKneelingPress } from "./entries/upper_body/half-kneeling-press";
import { pikePushUp } from "./entries/upper_body/pike-push-up";
import { deficitPushUp } from "./entries/upper_body/deficit-push-up";
import { ringDips } from "./entries/upper_body/ring-dips";
import { benchDips } from "./entries/upper_body/bench-dips";
import { latPulldown } from "./entries/upper_body/lat-pulldown";
import { neutralGripPulldown } from "./entries/upper_body/neutral-grip-pulldown";
import { straightArmPulldown } from "./entries/upper_body/straight-arm-pulldown";
import { cableRow } from "./entries/upper_body/cable-row";
import { tBarRow } from "./entries/upper_body/t-bar-row";
import { landmineRow } from "./entries/upper_body/landmine-row";
import { chestSupportedDumbbellRow } from "./entries/upper_body/chest-supported-dumbbell-row";
import { dumbbellRow } from "./entries/upper_body/dumbbell-row";
import { cableFacePullRow } from "./entries/upper_body/cable-face-pull-row";
import { ringRow } from "./entries/upper_body/ring-row";
import { feetElevatedRow } from "./entries/upper_body/feet-elevated-row";
import { bandRow } from "./entries/upper_body/band-row";
import { bentOverDumbbellReverseFly } from "./entries/upper_body/bent-over-dumbbell-reverse-fly";
import { cableReverseFly } from "./entries/upper_body/cable-reverse-fly";
import { barbellShrug } from "./entries/upper_body/barbell-shrug";
import { dumbbellShrug } from "./entries/upper_body/dumbbell-shrug";
import { uprightRow } from "./entries/upper_body/upright-row";
import { highPull } from "./entries/upper_body/high-pull";
import { barbellCurl } from "./entries/upper_body/barbell-curl";
import { ezBarCurl } from "./entries/upper_body/ez-bar-curl";
import { dumbbellCurl } from "./entries/upper_body/dumbbell-curl";
import { hammerCurl } from "./entries/upper_body/hammer-curl";
import { inclineDumbbellCurl } from "./entries/upper_body/incline-dumbbell-curl";
import { skullCrusher } from "./entries/upper_body/skull-crusher";
import { overheadTricepExtension } from "./entries/upper_body/overhead-tricep-extension";
import { tricepPushdown } from "./entries/upper_body/tricep-pushdown";
import { tricepDipMachine } from "./entries/upper_body/tricep-dip-machine";
import { ringMuscleUp } from "./entries/upper_body/ring-muscle-up";
import { archerPushUp } from "./entries/upper_body/archer-push-up";
import { kneePushUp } from "./entries/upper_body/knee-push-up";
import { sealRow } from "./entries/upper_body/seal-row";
import { proneTyi } from "./entries/upper_body/prone-tyi";
import { cableLateralRaise } from "./entries/upper_body/cable-lateral-raise";
import { dumbbellLateralRaise } from "./entries/upper_body/dumbbell-lateral-raise";
import { jerk } from "./entries/power/jerk";
import { snatchBalance } from "./entries/power/snatch-balance";
import { muscleSnatch } from "./entries/power/muscle-snatch";
import { cleanAndJerkComplex } from "./entries/power/clean-and-jerk-complex";
import { blockClean } from "./entries/power/block-clean";
import { pausedHangClean } from "./entries/power/paused-hang-clean";
import { hangPowerClean } from "./entries/power/hang-power-clean";
import { dbSnatch } from "./entries/power/db-snatch";
import { dbCleanAndPress } from "./entries/power/db-clean-and-press";
import { barbellThrowSquat } from "./entries/power/barbell-throw-squat";
import { seatedBoxJump } from "./entries/power/seated-box-jump";
import { bandAssistedJump } from "./entries/power/band-assisted-jump";
import { verticalJumpTest } from "./entries/power/vertical-jump-test";
import { medBallOverheadSlam } from "./entries/power/med-ball-overhead-slam";
import { medBallUnderhandToss } from "./entries/power/med-ball-underhand-toss";
import { medBallGrannyToss } from "./entries/power/med-ball-granny-toss";
import { landmineThrow } from "./entries/power/landmine-throw";
import { kbHighPull } from "./entries/power/kb-high-pull";
import { kbPushPress } from "./entries/power/kb-push-press";
import { doubleKbClean } from "./entries/power/double-kb-clean";
import { doubleKbJerk } from "./entries/power/double-kb-jerk";
import { clapPushUp } from "./entries/power/clap-push-up";
import { explosiveInvertedRow } from "./entries/power/explosive-inverted-row";
import { sledBroadJump } from "./entries/power/sled-broad-jump";
import { bandResistedSquatJump } from "./entries/power/band-resisted-squat-jump";
import { splitJumpLunge } from "./entries/power/split-jump-lunge";
import { jumpLunge } from "./entries/power/jump-lunge";
import { medicineBallVPass } from "./entries/power/medicine-ball-v-pass";
import { partnerMedBallPass } from "./entries/power/partner-med-ball-pass";
import { olympicPullComplex } from "./entries/power/olympic-pull-complex";
import { plyoStepUp } from "./entries/power/plyo-step-up";
import { depthJumpToBox } from "./entries/power/depth-jump-to-box";
import { singleArmKbSnatch } from "./entries/power/single-arm-kb-snatch";
import { barbellPushJerk } from "./entries/power/barbell-push-jerk";
import { countermovementMedBallThrow } from "./entries/power/countermovement-med-ball-throw";
import { cSkip } from "./entries/speed/c-skip";
import { highKnees } from "./entries/speed/high-knees";
import { buttKicks } from "./entries/speed/butt-kicks";
import { fastLegCycle } from "./entries/speed/fast-leg-cycle";
import { anklingDrill } from "./entries/speed/ankling-drill";
import { straightLegBound } from "./entries/speed/straight-leg-bound";
import { straightLegShuffle } from "./entries/speed/straight-leg-shuffle";
import { backwardRun } from "./entries/speed/backward-run";
import { backwardSprint } from "./entries/speed/backward-sprint";
import { shuffleDecel } from "./entries/speed/shuffle-decel";
import { cCurveSprint } from "./entries/speed/c-curve-sprint";
import { curveSprint } from "./entries/speed/curve-sprint";
import { serpentineSprint } from "./entries/speed/serpentine-sprint";
import { chaseSprint } from "./entries/speed/chase-sprint";
import { reactiveSprint } from "./entries/speed/reactive-sprint";
import { whistleSprint } from "./entries/speed/whistle-sprint";
import { ladderIckyShuffle } from "./entries/speed/ladder-icky-shuffle";
import { ladderInInOutOut } from "./entries/speed/ladder-in-in-out-out";
import { ladderLateralQuickFeet } from "./entries/speed/ladder-lateral-quick-feet";
import { ladderScissor } from "./entries/speed/ladder-scissor";
import { ladderSingleLeg } from "./entries/speed/ladder-single-leg";
import { overspeedSprint } from "./entries/speed/overspeed-sprint";
import { wicketAcceleration } from "./entries/speed/wicket-acceleration";
import { flyIn10m } from "./entries/speed/fly-in-10m";
import { flyIn20m } from "./entries/speed/fly-in-20m";
import { pushUpStart } from "./entries/speed/push-up-start";
import { rollingStart } from "./entries/speed/rolling-start";
import { lateralStartSprint } from "./entries/speed/lateral-start-sprint";
import { crossoverRun } from "./entries/speed/crossover-run";
import { cutAndSprintDrill } from "./entries/speed/cut-and-sprint-drill";
import { hollowRock } from "./entries/core/hollow-rock";
import { tuckHold } from "./entries/core/tuck-hold";
import { inclinePlank } from "./entries/core/incline-plank";
import { kneeSidePlank } from "./entries/core/knee-side-plank";
import { sidePlankHipLift } from "./entries/core/side-plank-hip-lift";
import { standingRollout } from "./entries/core/standing-rollout";
import { barbellRollout } from "./entries/core/barbell-rollout";
import { pallofWalkout } from "./entries/core/pallof-walkout";
import { supineDeadBug } from "./entries/core/supine-dead-bug";
import { quadrupedRotation } from "./entries/core/quadruped-rotation";
import { bearHold } from "./entries/core/bear-hold";
import { hangingLegRaise } from "./entries/core/hanging-leg-raise";
import { toesToBar } from "./entries/core/toes-to-bar";
import { lyingLegRaise } from "./entries/core/lying-leg-raise";
import { vUp } from "./entries/core/v-up";
import { lSitHold } from "./entries/core/l-sit-hold";
import { cableCrunch } from "./entries/core/cable-crunch";
import { weightedSitUp } from "./entries/core/weighted-sit-up";
import { declineSitUp } from "./entries/core/decline-sit-up";
import { russianTwist } from "./entries/core/russian-twist";
import { landmineAntiRotation } from "./entries/core/landmine-anti-rotation";
import { halfKneelingPallof } from "./entries/core/half-kneeling-pallof";
import { suitcaseHold } from "./entries/core/suitcase-hold";
import { plankShoulderTap } from "./entries/core/plank-shoulder-tap";
import { plankToPushUp } from "./entries/core/plank-to-push-up";
import { mountainClimber } from "./entries/core/mountain-climber";
import { deadBugHold } from "./entries/core/dead-bug-hold";
import { reverseCrunch } from "./entries/core/reverse-crunch";
import { suitcaseMarch } from "./entries/core/suitcase-march";
import { overheadWalkoutPlank } from "./entries/core/overhead-walkout-plank";
import { echoBikeInterval } from "./entries/conditioning/echo-bike-interval";
import { echoBikeZone2 } from "./entries/conditioning/echo-bike-zone2";
import { airBikeTabata } from "./entries/conditioning/air-bike-tabata";
import { row500mRepeat } from "./entries/conditioning/row-500m-repeat";
import { row1000mRepeat } from "./entries/conditioning/row-1000m-repeat";
import { row2kTest } from "./entries/conditioning/row-2k-test";
import { skiErg500m } from "./entries/conditioning/ski-erg-500m";
import { swimIntervals } from "./entries/conditioning/swim-intervals";
import { jumpRopeZone2 } from "./entries/conditioning/jump-rope-zone2";
import { jumpRopeDoubleUnders } from "./entries/conditioning/jump-rope-double-unders";
import { burpeeConditioning } from "./entries/conditioning/burpee-conditioning";
import { devilPress } from "./entries/conditioning/devil-press";
import { thrusterConditioning } from "./entries/conditioning/thruster-conditioning";
import { kettlebellComplexConditioning } from "./entries/conditioning/kettlebell-complex-conditioning";
import { barbellComplexConditioning } from "./entries/conditioning/barbell-complex-conditioning";
import { battleRopeWaves } from "./entries/conditioning/battle-rope-waves";
import { battleRopeAlternating } from "./entries/conditioning/battle-rope-alternating";
import { sledDragConditioning } from "./entries/conditioning/sled-drag-conditioning";
import { tireFlip } from "./entries/conditioning/tire-flip";
import { sandbagCarryConditioning } from "./entries/conditioning/sandbag-carry-conditioning";
import { ruckMarch } from "./entries/conditioning/ruck-march";
import { inclineRunZone2 } from "./entries/conditioning/incline-run-zone2";
import { track200mRepeat } from "./entries/conditioning/track-200m-repeat";
import { trackMileRepeats } from "./entries/conditioning/track-mile-repeats";
import { poolRecoverySwim } from "./entries/conditioning/pool-recovery-swim";
import { aquaJog } from "./entries/conditioning/aqua-jog";
import { versaClimberInterval } from "./entries/conditioning/versa-climber-interval";
import { versaClimberZone2 } from "./entries/conditioning/versa-climber-zone2";
import { crossTrainerInterval } from "./entries/conditioning/cross-trainer-interval";
import { crossTrainerZone2 } from "./entries/conditioning/cross-trainer-zone2";
import { stairmasterInterval } from "./entries/conditioning/stairmaster-interval";
import { stairmasterZone2 } from "./entries/conditioning/stairmaster-zone2";
import { hyroxSimulation } from "./entries/conditioning/hyrox-simulation";
import { ergLadder } from "./entries/conditioning/erg-ladder";
import { monostructuralTriplet } from "./entries/conditioning/monostructural-triplet";
import { foamRollRectusFemoris } from "./entries/recovery/foam-roll-rectus-femoris";
import { lacrosseBallQuad } from "./entries/recovery/lacrosse-ball-quad";
import { lacrosseBallHamstring } from "./entries/movement_prep/lacrosse-ball-hamstring";
import { figureFourStretch } from "./entries/recovery/figure-four-stretch";
import { latStretchWall } from "./entries/movement_prep/lat-stretch-wall";
import { calfStretchWall } from "./entries/recovery/calf-stretch-wall";
import { sideLyingHipAbduction } from "./entries/recovery/side-lying-hip-abduction";
import { standingQuadStretch } from "./entries/recovery/standing-quad-stretch";
import { standingHamstringStretch } from "./entries/recovery/standing-hamstring-stretch";
import { doorwayChestStretch } from "./entries/recovery/doorway-chest-stretch";
import { sleeperStretch } from "./entries/movement_prep/sleeper-stretch";
import { chinTuck } from "./entries/movement_prep/chin-tuck";
import { childsPose } from "./entries/recovery/childs-pose";
import { parasympatheticBreathing } from "./entries/movement_prep/parasympathetic-breathing";
import { foamRollItBand } from "./entries/recovery/foam-roll-it-band";
import { lacrosseBallPec } from "./entries/recovery/lacrosse-ball-pec";
import { lacrosseBallRhomboid } from "./entries/recovery/lacrosse-ball-rhomboid";
import { softTissueNeck } from "./entries/recovery/soft-tissue-neck";
import { gentleYogaFlow } from "./entries/recovery/gentle-yoga-flow";
import { mobilityFlowLower } from "./entries/recovery/mobility-flow-lower";
import { mobilityFlowUpper } from "./entries/recovery/mobility-flow-upper";
import { bandAssistedStretchHip } from "./entries/recovery/band-assisted-stretch-hip";
import { bandAssistedStretchHam } from "./entries/recovery/band-assisted-stretch-ham";
import { proneQuadStretch } from "./entries/recovery/prone-quad-stretch";
import { wallCalfStretch } from "./entries/recovery/wall-calf-stretch";
import { threadTheNeedle } from "./entries/movement_prep/thread-the-needle";
import { pillowPigeon } from "./entries/recovery/pillow-pigeon";
import { supineTwist } from "./entries/recovery/supine-twist";
import { easySpinRecovery } from "./entries/conditioning/easy-spin-recovery";
import { poolFloatRecovery } from "./entries/recovery/pool-float-recovery";
import { toeTouchProgression } from "./entries/recovery/toe-touch-progression";
import { singleLegHipBridge } from "./entries/lower_body/single-leg-hip-bridge";
import { barbellSplitSquat } from "./entries/lower_body/barbell-split-squat";
import { weightedDips } from "./entries/upper_body/weighted-dips";
import { ankleBounces } from "./entries/power/ankle-bounces";
import { calfRaise } from "./entries/lower_body/calf-raise";
import { endRangeAnkleLift } from "./entries/movement_prep/end-range-ankle-lift";
import { calfStretch } from "./entries/movement_prep/calf-stretch";
import { loadedCossackSquat } from "./entries/lower_body/loaded-cossack-squat";
import { loadedJeffersonCurl } from "./entries/lower_body/loaded-jefferson-curl";
import { backwardWalk } from "./entries/speed/backward-walk";
import { weightedTibialisRaise } from "./entries/lower_body/weighted-tibialis-raise";
import { toeRaises } from "./entries/movement_prep/toe-raises";
import { cableExternalRotation } from "./entries/upper_body/cable-external-rotation";
import { bandInternalRotation } from "./entries/upper_body/band-internal-rotation";
import { calfRaiseHold } from "./entries/movement_prep/calf-raise-hold";
import { wallSit } from "./entries/movement_prep/wall-sit";
import { monsterWalk } from "./entries/movement_prep/monster-walk";
import { pushDown } from "./entries/upper_body/push-down";
import { foamRollHipFlexor } from "./entries/movement_prep/foam-roll-hip-flexor";
import { downDogPrep } from "./entries/movement_prep/down-dog-prep";
import { proneScorpion } from "./entries/movement_prep/prone-scorpion";
import { segmentalCatCow } from "./entries/movement_prep/segmental-cat-cow";
import { quadrupedHipExtension } from "./entries/movement_prep/quadruped-hip-extension";
import { highKneeMarch } from "./entries/movement_prep/high-knee-march";
import { cariocaPrep } from "./entries/movement_prep/carioca-prep";
import { lateralShufflePrep } from "./entries/movement_prep/lateral-shuffle-prep";
import { bearCrawlPrep } from "./entries/movement_prep/bear-crawl-prep";
import { wristCars } from "./entries/movement_prep/wrist-cars";
import { spineSegmentalCars } from "./entries/movement_prep/spine-segmental-cars";
import { kneeCars } from "./entries/movement_prep/knee-cars";
import { elbowCars } from "./entries/movement_prep/elbow-cars";
import { neckCars } from "./entries/movement_prep/neck-cars";
import { shortFootDrill } from "./entries/movement_prep/short-foot-drill";
import { halfKneelingHipFlexorMob } from "./entries/movement_prep/half-kneeling-hip-flexor-mob";
import { pigeonPrepStretch } from "./entries/movement_prep/pigeon-prep-stretch";
import { figureFourGluteStretch } from "./entries/movement_prep/figure-four-glute-stretch";
import { deepLungeHipMob } from "./entries/movement_prep/deep-lunge-hip-mob";
import { frogStretchPrep } from "./entries/movement_prep/frog-stretch-prep";
import { adductorRockBack } from "./entries/movement_prep/adductor-rock-back";
import { lyingHipRotation } from "./entries/movement_prep/lying-hip-rotation";
import { standingHipCars } from "./entries/movement_prep/standing-hip-cars";
import { hipAirplanePrep } from "./entries/movement_prep/hip-airplane-prep";
import { prayerStretchTspine } from "./entries/movement_prep/prayer-stretch-tspine";
import { wallAngels } from "./entries/movement_prep/wall-angels";
import { quadrupedExtensionRotation } from "./entries/movement_prep/quadruped-extension-rotation";
import { sideLyingWindmill } from "./entries/movement_prep/side-lying-windmill";
import { standingSpineWave } from "./entries/movement_prep/standing-spine-wave";
import { benchTSpineStretch } from "./entries/movement_prep/bench-t-spine-stretch";
import { bandShoulderCars } from "./entries/movement_prep/band-shoulder-cars";
import { deadHangPrep } from "./entries/movement_prep/dead-hang-prep";
import { crossBodyStretch } from "./entries/movement_prep/cross-body-stretch";
import { wallWalkPrep } from "./entries/movement_prep/wall-walk-prep";
import { upperTrapStretch } from "./entries/movement_prep/upper-trap-stretch";
import { levatorScapStretch } from "./entries/movement_prep/levator-scap-stretch";
import { cervicalRotationMob } from "./entries/movement_prep/cervical-rotation-mob";
import { proneCervicalExtensionIso } from "./entries/movement_prep/prone-cervical-extension-iso";
import { seatedNeckRetraction } from "./entries/movement_prep/seated-neck-retraction";
import { wristCircles } from "./entries/movement_prep/wrist-circles";
import { quadrupedWristPrep } from "./entries/movement_prep/quadruped-wrist-prep";
import { forearmWallStretch } from "./entries/movement_prep/forearm-wall-stretch";
import { prayerStretchForearm } from "./entries/movement_prep/prayer-stretch-forearm";
import { forearmPronationSupination } from "./entries/movement_prep/forearm-pronation-supination";
import { fingerExtensionBand } from "./entries/movement_prep/finger-extension-band";
import { supinePelvicReset } from "./entries/recovery/supine-pelvic-reset";
import { gentleFlowReset } from "./entries/recovery/gentle-flow-reset";
import { calfFlushWalk } from "./entries/recovery/calf-flush-walk";
import { shoulderDecompressionBreath } from "./entries/recovery/shoulder-decompression-breath";
import { hipFlexorRecoveryStretch } from "./entries/recovery/hip-flexor-recovery-stretch";
import { movementResetFlow } from "./entries/recovery/movement-reset-flow";
import { postureResetStand } from "./entries/recovery/posture-reset-stand";
import { nervousSystemWalkReset } from "./entries/recovery/nervous-system-walk-reset";
import { sessionCloseBreath } from "./entries/recovery/session-close-breath";
import { bodyweightSquat } from "./entries/lower_body/bodyweight-squat";
import { crossArmFrontSquat } from "./entries/lower_body/cross-arm-front-squat";
import { tempoFrontSquat } from "./entries/lower_body/tempo-front-squat";
import { pausedFrontSquat } from "./entries/lower_body/paused-front-squat";
import { wideStanceSquat } from "./entries/lower_body/wide-stance-squat";
import { heelElevatedGobletSquat } from "./entries/lower_body/heel-elevated-goblet-squat";
import { tempoGobletSquat } from "./entries/lower_body/tempo-goblet-squat";
import { kettlebellSumoSquat } from "./entries/lower_body/kettlebell-sumo-squat";
import { dumbbellSquat } from "./entries/lower_body/dumbbell-squat";
import { gobletPauseSquat } from "./entries/lower_body/goblet-pause-squat";
import { bulgarianSplitSquat } from "./entries/lower_body/bulgarian-split-squat";
import { stepBackLunge } from "./entries/lower_body/step-back-lunge";
import { frontRackLunge } from "./entries/lower_body/front-rack-lunge";
import { weightedStepUp } from "./entries/lower_body/weighted-step-up";
import { singleLegBoxSquat } from "./entries/lower_body/single-leg-box-squat";
import { skaterSquat } from "./entries/lower_body/skater-squat";
import { shrimpSquat } from "./entries/lower_body/shrimp-squat";
import { bStanceSquat } from "./entries/lower_body/b-stance-squat";
import { trapBarHighPull } from "./entries/lower_body/trap-bar-high-pull";
import { safetyBarGoodMorning } from "./entries/lower_body/safety-bar-good-morning";
import { seatedGoodMorning } from "./entries/lower_body/seated-good-morning";
import { zPress } from "./entries/upper_body/z-press";
import { svendPress } from "./entries/upper_body/svend-press";
import { neutralGripPullUp } from "./entries/upper_body/neutral-grip-pull-up";
import { deadHang } from "./entries/upper_body/dead-hang";
import { platePinchHold } from "./entries/upper_body/plate-pinch-hold";
import { fatGripDeadlift } from "./entries/upper_body/fat-grip-deadlift";
import { towelGripPullUp } from "./entries/upper_body/towel-grip-pull-up";
import { lateralRaise } from "./entries/upper_body/lateral-raise";
import { cubanPress } from "./entries/upper_body/cuban-press";
import { rearDeltFly } from "./entries/upper_body/rear-delt-fly";
import { busDriver } from "./entries/upper_body/bus-driver";
import { neckFlexionIso } from "./entries/upper_body/neck-flexion-iso";
import { neckExtensionIso } from "./entries/upper_body/neck-extension-iso";
import { neckLateralFlexionIso } from "./entries/upper_body/neck-lateral-flexion-iso";
import { weightedNeckExtension } from "./entries/upper_body/weighted-neck-extension";
import { powerJerk } from "./entries/power/power-jerk";
import { medBallPushPress } from "./entries/power/med-ball-push-press";
import { medBallSideThrow } from "./entries/power/med-ball-side-throw";
import { grannyThrow } from "./entries/power/granny-throw";
import { behindHeadThrow } from "./entries/power/behind-head-throw";
import { scoopThrow } from "./entries/power/scoop-throw";
import { chestPassReactive } from "./entries/power/chest-pass-reactive";
import { rotationalScoopThrow } from "./entries/power/rotational-scoop-throw";
import { overheadBackwardThrow } from "./entries/power/overhead-backward-throw";
import { stepOutThrow } from "./entries/power/step-out-throw";
import { verticalJump } from "./entries/power/vertical-jump";
import { splitSquatJump } from "./entries/power/split-squat-jump";
import { landingHold } from "./entries/power/landing-hold";
import { snapDown } from "./entries/power/snap-down";
import { powerSkip } from "./entries/power/power-skip";
import { anklingBound } from "./entries/power/ankling-bound";
import { hillSprint } from "./entries/speed/hill-sprint";
import { highKneeDrill } from "./entries/speed/high-knee-drill";
import { ankling } from "./entries/speed/ankling";
import { buttKickRun } from "./entries/speed/butt-kick-run";
import { yAgilityDrill } from "./entries/speed/y-agility-drill";
import { cyclingDrill } from "./entries/speed/cycling-drill";
import { pawingDrill } from "./entries/speed/pawing-drill";
import { postureRunDrill } from "./entries/speed/posture-run-drill";
import { armDriveDrill } from "./entries/speed/arm-drive-drill";
import { cariocaSprint } from "./entries/speed/carioca-sprint";
import { multiDirectionHop } from "./entries/speed/multi-direction-hop";
import { reactiveCutDrill } from "./entries/speed/reactive-cut-drill";
import { mirrorDrill } from "./entries/speed/mirror-drill";
import { chaosAgility } from "./entries/speed/chaos-agility";
import { crossoverStepDrill } from "./entries/speed/crossover-step-drill";
import { skiErgTempo } from "./entries/conditioning/ski-erg-tempo";
import { poliquinStep } from "./entries/movement_prep/poliquin-step";
import { razorCurl } from "./entries/movement_prep/razor-curl";
import { terminalKneeExtension } from "./entries/movement_prep/terminal-knee-extension";
import { vmoWallSit } from "./entries/movement_prep/vmo-wall-sit";

export const MASTER_EXERCISES: MasterExercise[] = [
  highBarSquat,
  lowBarSquat,
  frontSquat,
  gobletSquat,
  pausedSquat,
  boxSquat,
  trapBarDeadlift,
  conventionalDeadlift,
  sumoDeadlift,
  romanianDeadlift,
  singleLegRdl,
  barbellHipThrust,
  benchPress,
  floorPress,
  overheadPress,
  pushPress,
  landminePress,
  pullUp,
  barbellRow,
  chestSupportedRow,
  invertedRow,
  rearFootElevatedSplitSquat,
  splitSquat,
  walkingLunge,
  stepUp,
  pushUp,
  dips,
  zercherSquat,
  aSkip,
  bSkip,
  wicketRun,
  wallDrill,
  fallingStart,
  ex3PointStart,
  blockStart,
  accelerationSprint,
  ex10mSprint,
  ex20mSprint,
  ex30mSprint,
  maxVelocitySprint,
  flyingSprint,
  buildUpSprint,
  resistedSprint,
  sledSprint,
  decelerationDrill,
  brakingSprint,
  stopAndGoSprint,
  ex90DegreeCod,
  ex505Cod,
  proShuttle,
  tempoSprint,
  boxJump,
  depthJump,
  squatJump,
  countermovementJump,
  broadJump,
  singleLegHop,
  lateralBound,
  skaterHop,
  tuckJump,
  hurdleHop,
  continuousHurdleHop,
  lateralHurdleHop,
  bounds,
  alternatingBound,
  singleLegBound,
  pogoHop,
  reactiveHop,
  reactiveBoxJump,
  dropLanding,
  stickLanding,
  singleLegLanding,
  altitudeLanding,
  depthDrop,
  approachJump,
  hurdleJump,
  worldsGreatestStretch,
  atgSplitSquat,
  loadedAtgSplitSquat,
  ex9090HipSwitch,
  seated9090,
  ex9090PigeonLift,
  hipCars,
  shoulderCars,
  ankleCars,
  couchStretch,
  halfKneelingHipFlexor,
  pigeonPoseLoaded,
  cossackSquat,
  deepSquatHold,
  tSpineRotation,
  thoracicWindmill,
  jeffersonCurl,
  endRangeLiftOff,
  hipAirplane,
  passiveToActiveHip,
  ankleMobilityWall,
  proneSplitSquat,
  frogStretch,
  squatToStand,
  movementPrep,
  upperBodyPrep,
  assaultBike,
  assaultBikeZone2,
  assaultBikeInterval,
  zone2Run,
  tempoRun,
  fartlekRun,
  sprintInterval3030,
  sprintInterval20s,
  hillSprintInterval,
  run400mRepeat,
  run800mTempo,
  rowerZone2,
  rowerInterval,
  skiErgZone2,
  skiErgInterval,
  bikeZone2,
  bikeInterval,
  sledPushConditioning,
  prowlerPush,
  inclineWalkZone2,
  tempoSprintConditioning,
  circuitFarmerWalk,
  mixedModalConditioning,
  swimErgZone2,
  farmerCarry,
  suitcaseCarry,
  frontRackCarry,
  overheadCarry,
  waiterCarry,
  crossBodyCarry,
  zercherCarry,
  yokeCarry,
  backwardSledDrag,
  forwardSledDrag,
  sledMarch,
  rackMarch,
  kbFrontRackMarch,
  singleArmOverheadMarch,
  trapBarCarry,
  sandbagCarry,
  deadBug,
  hollowHold,
  plank,
  sidePlank,
  abWheelRollout,
  pallofPress,
  antiRotationHold,
  copenhagenPlank,
  birdDog,
  bearCrawl,
  stirThePot,
  halfKneelingChop,
  landmineRotation,
  cableChop,
  suitcaseDeadlift,
  rkcPlank,
  crawlingPlank,
  hangingKneeRaise,
  reversePlankMarch,
  obliqueSqueeze,
  bandPallofPress,
  weightedPlank,
  tibialisRaise,
  tibialisWallSit,
  soleusRaise,
  copenhagenAdduction,
  copenhagenEccentric,
  copenhagenDynamic,
  rotatorCuffExternalRotation,
  rotatorCuffInternalRotation,
  bandExternalRotation,
  bandPullApart,
  facePull,
  ytw,
  neckIsoFlexion,
  neckIsoExtension,
  neckIsoLateral,
  achillesIsometric,
  soleusIsometric,
  patellarIsometric,
  spanishSquat,
  scapPushUp,
  scapPullUp,
  wallSlide,
  footIntrinsicRaise,
  singleLegBalance,
  ankleInversionEversion,
  medicineBallSlam,
  kbSwing,
  kbClean,
  kbSnatch,
  turkishGetUp,
  cleanPull,
  hangClean,
  powerClean,
  medBallChestPass,
  medicineBallRotationalThrow,
  medBallScoopToss,
  lateralShuffleToSprint,
  proAgilityShuttle,
  tDrill,
  reactiveShuffle,
  trapBarJump,
  kbGobletClean,
  wallBall,
  rotationalSlam,
  overheadMedBallThrow,
  lateralShuffleCod,
  hurdleStepover,
  sandbagClean,
  marchSkip,
  sitToStand,
  frontFootElevatedSplitSquat,
  overheadSquat,
  andersonSquat,
  cyclistSquat,
  hipHingeDowel,
  gluteBridge,
  kettlebellDeadlift,
  goodMorning,
  snatchGripDeadlift,
  deficitDeadlift,
  bStanceRdl,
  singleLegHipThrust,
  nordicCurl,
  sliderHamstringCurl,
  wallPushUp,
  inclinePushUp,
  tempoPushUp,
  feetElevatedPushUp,
  halfKneelingLandminePress,
  ringPushUp,
  weightedPushUp,
  plyometricPushUp,
  singleArmPushUp,
  handstandPushUp,
  bandAssistedPullUp,
  chinUp,
  pendlayRow,
  weightedPullUp,
  chestToBarPullUp,
  muscleUp,
  singleArmRow,
  meadowsRow,
  archerPullUp,
  ropeClimb,
  hangPowerPosition,
  hangSnatch,
  powerSnatch,
  pushJerk,
  splitJerk,
  squatClean,
  squatSnatch,
  snatchPull,
  overheadYokeWalk,
  dragonFlag,
  catCow,
  couchStretchPrep,
  recoveryWalk,
  eccentricCalfRaise,
  assistedNordicCurl,
  boxBreathingRecovery,
  foamRollQuads,
  legsUpWall,
  diaphragmaticBreathing,
  boxBreathing,
  crocodileBreathing,
  ex9090BreathingDrill,
  wallBreathingBridge,
  foamRollHamstrings,
  foamRollGlutes,
  foamRollTSpine,
  foamRollLats,
  foamRollCalves,
  lacrosseBallFoot,
  lacrosseBallPiriformis,
  minibandGluteBridge,
  minibandClamshell,
  minibandMonsterWalk,
  minibandLateralWalk,
  gluteBridgeMarch,
  scapularActivationSeries,
  inchworm,
  catCowFlow,
  quadrupedRockBack,
  contralateralMarch,
  ipsilateralMarch,
  ankleBouncePrep,
  hipFlexorBandActivation,
  standingHipFlexorMarch,
  thoracicExtensionRoller,
  openBookStretch,
  dowelOverheadSquatScreen,
  lateralLungePrep,
  singleLegBalancePrep,
  powerSkipPrep,
  touchdownSkipPrep,
  breathingLadderWarmup,
  nasalBreathingWalk,
  proneHipExtensionHold,
  proneYRaise,
  bandedHipDistraction,
  walkoutPlank,
  monsterWalkForward,
  lateralBandWalk,
  supineBreathingHold,
  childsPoseRock,
  toeYoga,
  reverseLunge,
  forwardLunge,
  lateralLunge,
  curtsyLunge,
  deficitLunge,
  barbellReverseLunge,
  dumbbellSplitSquat,
  legPress,
  hackSquat,
  beltSquat,
  safetyBarSquat,
  pinSquat,
  heelsElevatedSquat,
  snatchGripSquat,
  landmineSquat,
  sissySquat,
  pistolSquat,
  assistedPistolSquat,
  petersonStepUp,
  highBoxStepUp,
  lowBoxStepUp,
  lateralStepUp,
  stepDown,
  standingCalfRaise,
  seatedCalfRaise,
  donkeyCalfRaise,
  legExtension,
  lyingLegCurl,
  seatedLegCurl,
  gluteHamRaise,
  reverseHyper,
  backExtension,
  cablePullThrough,
  stiffLegDeadlift,
  pausedDeadlift,
  rackPull,
  blockPull,
  frogPump,
  bandedHipThrust,
  hipThrustMachine,
  cableKickback,
  gluteKickbackMachine,
  dumbbellHipThrust,
  landmineRdl,
  singleLegGluteBridge,
  singleLegPress,
  hipAbductionMachine,
  hipAdductionMachine,
  pendulumSquat,
  tempoBackSquat,
  dumbbellRomanianDeadlift,
  trapBarRdl,
  barbellWalkingLunge,
  smithMachineSquat,
  smithMachineSplitSquat,
  closeGripBench,
  inclineBenchPress,
  declineBenchPress,
  inclineDumbbellPress,
  dumbbellBenchPress,
  dumbbellFly,
  cableFly,
  pecDeck,
  arnoldPress,
  dumbbellShoulderPress,
  seatedDumbbellPress,
  halfKneelingPress,
  pikePushUp,
  deficitPushUp,
  ringDips,
  benchDips,
  latPulldown,
  neutralGripPulldown,
  straightArmPulldown,
  cableRow,
  tBarRow,
  landmineRow,
  chestSupportedDumbbellRow,
  dumbbellRow,
  cableFacePullRow,
  ringRow,
  feetElevatedRow,
  bandRow,
  bentOverDumbbellReverseFly,
  cableReverseFly,
  barbellShrug,
  dumbbellShrug,
  uprightRow,
  highPull,
  barbellCurl,
  ezBarCurl,
  dumbbellCurl,
  hammerCurl,
  inclineDumbbellCurl,
  skullCrusher,
  overheadTricepExtension,
  tricepPushdown,
  tricepDipMachine,
  ringMuscleUp,
  archerPushUp,
  kneePushUp,
  sealRow,
  proneTyi,
  cableLateralRaise,
  dumbbellLateralRaise,
  jerk,
  snatchBalance,
  muscleSnatch,
  cleanAndJerkComplex,
  blockClean,
  pausedHangClean,
  hangPowerClean,
  dbSnatch,
  dbCleanAndPress,
  barbellThrowSquat,
  seatedBoxJump,
  bandAssistedJump,
  verticalJumpTest,
  medBallOverheadSlam,
  medBallUnderhandToss,
  medBallGrannyToss,
  landmineThrow,
  kbHighPull,
  kbPushPress,
  doubleKbClean,
  doubleKbJerk,
  clapPushUp,
  explosiveInvertedRow,
  sledBroadJump,
  bandResistedSquatJump,
  splitJumpLunge,
  jumpLunge,
  medicineBallVPass,
  partnerMedBallPass,
  olympicPullComplex,
  plyoStepUp,
  depthJumpToBox,
  singleArmKbSnatch,
  barbellPushJerk,
  countermovementMedBallThrow,
  cSkip,
  highKnees,
  buttKicks,
  fastLegCycle,
  anklingDrill,
  straightLegBound,
  straightLegShuffle,
  backwardRun,
  backwardSprint,
  shuffleDecel,
  cCurveSprint,
  curveSprint,
  serpentineSprint,
  chaseSprint,
  reactiveSprint,
  whistleSprint,
  ladderIckyShuffle,
  ladderInInOutOut,
  ladderLateralQuickFeet,
  ladderScissor,
  ladderSingleLeg,
  overspeedSprint,
  wicketAcceleration,
  flyIn10m,
  flyIn20m,
  pushUpStart,
  rollingStart,
  lateralStartSprint,
  crossoverRun,
  cutAndSprintDrill,
  hollowRock,
  tuckHold,
  inclinePlank,
  kneeSidePlank,
  sidePlankHipLift,
  standingRollout,
  barbellRollout,
  pallofWalkout,
  supineDeadBug,
  quadrupedRotation,
  bearHold,
  hangingLegRaise,
  toesToBar,
  lyingLegRaise,
  vUp,
  lSitHold,
  cableCrunch,
  weightedSitUp,
  declineSitUp,
  russianTwist,
  landmineAntiRotation,
  halfKneelingPallof,
  suitcaseHold,
  plankShoulderTap,
  plankToPushUp,
  mountainClimber,
  deadBugHold,
  reverseCrunch,
  suitcaseMarch,
  overheadWalkoutPlank,
  echoBikeInterval,
  echoBikeZone2,
  airBikeTabata,
  row500mRepeat,
  row1000mRepeat,
  row2kTest,
  skiErg500m,
  swimIntervals,
  jumpRopeZone2,
  jumpRopeDoubleUnders,
  burpeeConditioning,
  devilPress,
  thrusterConditioning,
  kettlebellComplexConditioning,
  barbellComplexConditioning,
  battleRopeWaves,
  battleRopeAlternating,
  sledDragConditioning,
  tireFlip,
  sandbagCarryConditioning,
  ruckMarch,
  inclineRunZone2,
  track200mRepeat,
  trackMileRepeats,
  poolRecoverySwim,
  aquaJog,
  versaClimberInterval,
  versaClimberZone2,
  crossTrainerInterval,
  crossTrainerZone2,
  stairmasterInterval,
  stairmasterZone2,
  hyroxSimulation,
  ergLadder,
  monostructuralTriplet,
  foamRollRectusFemoris,
  lacrosseBallQuad,
  lacrosseBallHamstring,
  figureFourStretch,
  latStretchWall,
  calfStretchWall,
  sideLyingHipAbduction,
  standingQuadStretch,
  standingHamstringStretch,
  doorwayChestStretch,
  sleeperStretch,
  chinTuck,
  childsPose,
  parasympatheticBreathing,
  foamRollItBand,
  lacrosseBallPec,
  lacrosseBallRhomboid,
  softTissueNeck,
  gentleYogaFlow,
  mobilityFlowLower,
  mobilityFlowUpper,
  bandAssistedStretchHip,
  bandAssistedStretchHam,
  proneQuadStretch,
  wallCalfStretch,
  threadTheNeedle,
  pillowPigeon,
  supineTwist,
  easySpinRecovery,
  poolFloatRecovery,
  toeTouchProgression,
  singleLegHipBridge,
  barbellSplitSquat,
  weightedDips,
  ankleBounces,
  calfRaise,
  endRangeAnkleLift,
  calfStretch,
  loadedCossackSquat,
  loadedJeffersonCurl,
  backwardWalk,
  weightedTibialisRaise,
  toeRaises,
  cableExternalRotation,
  bandInternalRotation,
  calfRaiseHold,
  wallSit,
  monsterWalk,
  pushDown,
  foamRollHipFlexor,
  downDogPrep,
  proneScorpion,
  segmentalCatCow,
  quadrupedHipExtension,
  highKneeMarch,
  cariocaPrep,
  lateralShufflePrep,
  bearCrawlPrep,
  wristCars,
  spineSegmentalCars,
  kneeCars,
  elbowCars,
  neckCars,
  shortFootDrill,
  halfKneelingHipFlexorMob,
  pigeonPrepStretch,
  figureFourGluteStretch,
  deepLungeHipMob,
  frogStretchPrep,
  adductorRockBack,
  lyingHipRotation,
  standingHipCars,
  hipAirplanePrep,
  prayerStretchTspine,
  wallAngels,
  quadrupedExtensionRotation,
  sideLyingWindmill,
  standingSpineWave,
  benchTSpineStretch,
  bandShoulderCars,
  deadHangPrep,
  crossBodyStretch,
  wallWalkPrep,
  upperTrapStretch,
  levatorScapStretch,
  cervicalRotationMob,
  proneCervicalExtensionIso,
  seatedNeckRetraction,
  wristCircles,
  quadrupedWristPrep,
  forearmWallStretch,
  prayerStretchForearm,
  forearmPronationSupination,
  fingerExtensionBand,
  supinePelvicReset,
  gentleFlowReset,
  calfFlushWalk,
  shoulderDecompressionBreath,
  hipFlexorRecoveryStretch,
  movementResetFlow,
  postureResetStand,
  nervousSystemWalkReset,
  sessionCloseBreath,
  bodyweightSquat,
  crossArmFrontSquat,
  tempoFrontSquat,
  pausedFrontSquat,
  wideStanceSquat,
  heelElevatedGobletSquat,
  tempoGobletSquat,
  kettlebellSumoSquat,
  dumbbellSquat,
  gobletPauseSquat,
  bulgarianSplitSquat,
  stepBackLunge,
  frontRackLunge,
  weightedStepUp,
  singleLegBoxSquat,
  skaterSquat,
  shrimpSquat,
  bStanceSquat,
  trapBarHighPull,
  safetyBarGoodMorning,
  seatedGoodMorning,
  zPress,
  svendPress,
  neutralGripPullUp,
  deadHang,
  platePinchHold,
  fatGripDeadlift,
  towelGripPullUp,
  lateralRaise,
  cubanPress,
  rearDeltFly,
  busDriver,
  neckFlexionIso,
  neckExtensionIso,
  neckLateralFlexionIso,
  weightedNeckExtension,
  powerJerk,
  medBallPushPress,
  medBallSideThrow,
  grannyThrow,
  behindHeadThrow,
  scoopThrow,
  chestPassReactive,
  rotationalScoopThrow,
  overheadBackwardThrow,
  stepOutThrow,
  verticalJump,
  splitSquatJump,
  landingHold,
  snapDown,
  powerSkip,
  anklingBound,
  hillSprint,
  highKneeDrill,
  ankling,
  buttKickRun,
  yAgilityDrill,
  cyclingDrill,
  pawingDrill,
  postureRunDrill,
  armDriveDrill,
  cariocaSprint,
  multiDirectionHop,
  reactiveCutDrill,
  mirrorDrill,
  chaosAgility,
  crossoverStepDrill,
  skiErgTempo,
  poliquinStep,
  razorCurl,
  terminalKneeExtension,
  vmoWallSit,
];

export const EXERCISES = mastersToExerciseRecord(MASTER_EXERCISES);
export const EXERCISE_LIST = Object.values(EXERCISES);
export const EXERCISE_COUNT = MASTER_EXERCISES.length;
