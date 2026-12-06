# Coaching rule compliance register

Source: knowledge/engine-rules. Unverified means evidence has not yet been reviewed; it does not mean missing. Mark implemented only with code and test evidence. Preserve ATHLETE_METHOD.md as authority.

| Rule | Name | Status | Evidence |
|---|---|---|---|
| MP-001 | Never Progress Load Before Movement Quality | Partial | Form breakdown recorded in working-set evidence, blocks load increases, adaptation progression and positive movement-quality learning. progressionJourney.test.ts and missionWork.test.ts passed CI #395. Full joint-specific ROM regression still outstanding. |
| MP-002 | Never Remove Primary Movement Intent | Unverified | — |
| MP-003 | Remove Accessories Before Compounds | Unverified | — |
| MP-004 | Power Precedes Maximal Strength Same Session | Unverified | — |
| MP-005 | Mobility Precedes Loaded Mobility | Unverified | — |
| MP-006 | Loaded Mobility Precedes Primary Strength | Unverified | — |
| MP-007 | Sprinting Follows Preparation | Unverified | — |
| MP-008 | Plyometrics Require Green or Amber Readiness | Unverified | — |
| MP-009 | Bilateral Precedes Maximal Unilateral Loading | Unverified | — |
| MP-010 | Carry Follows Primary Strength | Unverified | — |
| MP-011 | Rotate Paired With Push or Pull Weekly | Unverified | — |
| MP-012 | Hinge Required on Lower Force Missions | Unverified | — |
| MP-013 | Unilateral Required on Lower Force Missions | Unverified | — |
| MP-014 | Push and Pull Both Required Upper Force | Unverified | — |
| MP-015 | No Duplicate Movement Pattern Same Session | Unverified | — |
| MP-016 | Crawl and Core Not Interchangeable | Unverified | — |
| MP-017 | Throw Before Fatigue Accumulation | Unverified | — |
| MP-018 | Locomotion Warmup Before Field Patterns | Unverified | — |
| MP-019 | Ability Before Performance Slot Fill | Unverified | — |
| MP-020 | Emergency Session Minimum Pattern Coverage | Unverified | — |
| MP-021 | Pain Activation Precedes All Movement | Implemented | `painAdaptation.ts` selects eligible activation drills. `sessionAssembly.ts` places them first and removes duplicates. Both starter and standard sessions are covered in `engine/listedExercises.test.ts`. |
| MP-022 | Cooldown Mobility Last | Unverified | — |
| MP-023 | Conditioning Last on Strength Missions | Unverified | — |
| MP-024 | Skill Before Strength on Power Mission | Unverified | — |
| MP-025 | Anti-Rotation With Upper Force | Unverified | — |
| MP-026 | Spine Mobility Before Axial Load | Unverified | — |
| MP-027 | Foot Ankle Before Jump | Unverified | — |
| MP-028 | Pattern Over Muscle Group | Unverified | — |
| MP-029 | One Primary Pattern Per Slot | Unverified | — |
| MP-030 | Mission Intent Matches Blueprint Mission | Unverified | — |
| SB-001 | Fixed Block Order Never Inverts | Unverified | — |
| SB-002 | Core Blueprint Before Filler Blueprint | Unverified | — |
| SB-003 | Time Budget Filler Gate | Unverified | — |
| SB-004 | Session Duration Equals Estimated Work | Unverified | — |
| SB-005 | Deduplicate Exercise IDs | Unverified | — |
| SB-006 | Required Slot Search Failure Logs Reason | Unverified | — |
| SB-007 | Relaxed Search Must Log Relaxations | Unverified | — |
| SB-008 | Joint Stress Derived From Pain | Unverified | — |
| SB-009 | Readiness Caps Difficulty | Unverified | — |
| SB-010 | Injury Contraindication at Severity 6 | Unverified | — |
| SB-011 | Severe Pain Contraindication Filter | Unverified | — |
| SB-012 | Moderate Pain Activation Prepend | Unverified | — |
| SB-013 | Equipment Filter Hard Gate | Unverified | — |
| SB-014 | Blueprint Fallback Default | Unverified | — |
| SB-015 | Prescribe Every Resolved Exercise | Unverified | — |
| SB-016 | Performance History Keyed by Exercise ID | Unverified | — |
| SB-017 | Selection Reason Required | Unverified | — |
| SB-018 | Reasons Array Minimum Content | Unverified | — |
| SB-019 | Optional Component Silent Skip | Unverified | — |
| SB-020 | Filler Component Time Gate | Unverified | — |
| SB-021 | Emergency Fallback Trigger | Partial | Mission-specific emergency fallback preserves original intent and eligibility instead of generic unrelated push/pull/mobility. Deliberate safety deviation from literal fallback; no valid primary can still leave session unavailable. Competition tests and longitudinal simulations CI #600. |
| SB-022 | Mission Passed to Prescription | Unverified | — |
| SB-023 | Available Minutes Caps Duration Metadata | Unverified | — |
| SB-024 | Readiness Low Adds Joint Stress Default | Unverified | — |
| SB-025 | Search Intent Override | Unverified | — |
| SB-026 | Category Filter When Specified | Unverified | — |
| SB-027 | Lowest Difficulty First Match | Unverified | — |
| SB-028 | Session ID Generated From Mission | Unverified | — |
| SB-029 | Focus Tags Include Mission and Adaptive | Unverified | — |
| SB-030 | Regenerate on Meaningful State Change | Unverified | — |
| PR-001 | ROM Before Load | Unverified | — |
| PR-002 | Tempo Before Load | Unverified | — |
| PR-003 | Stability Before Intensity | Implemented | Training-age difficulty ceiling and final beginner/amber strength and power RPE caps; amber scores 55–74 capped at difficulty 3. deloadRules.test.ts and listedExercises.test.ts passed CI #399. |
| PR-004 | Capacity Before Performance | Unverified | — |
| PR-005 | Volume Before Intensity | Unverified | — |
| PR-006 | Intensity Before Complexity Conditional | Unverified | — |
| PR-007 | One Variable Per Mesocycle Step | Partial | Previous working prescription retained; hold load if sets, reps, tempo, duration or rest change, and cap RPE when load increases. missionWork.test.ts CI #600. Older records without prescription snapshots and non-load progression still need coverage. |
| PR-008 | RPE Undershoot Triggers Load Up | Partial | lib/progression.rules.test.ts undershoot increments; prescriptionEngine.ts readiness/pain load hold; missionWork.test.ts proves ramps do not manufacture progression streaks; full integration still unverified |
| PR-009 | RPE Overshoot Triggers Load Down | Partial | lib/progression.rules.test.ts overshoot decrements; missionWork.test.ts excludes ramp evidence; full integration still unverified |
| PR-010 | No Load Without Baseline or History | Partial | lib/progression.rules.test.ts unknown working weight omitted; all prescription paths not verified |
| PR-011 | Beginner Load Percent Cap | Unverified | — |
| PR-012 | Intermediate Load Percent Cap | Unverified | — |
| PR-013 | Advanced Load Percent Cap | Unverified | — |
| PR-014 | Standard Increment 2.5kg | Implemented | lib/progression.ts baseline roundToNearest2_5; progression.rules.test.ts verifies 3 baseline calculations and nonstandard matched load hold; CI #359 passed |
| PR-015 | Exercise Progression Chain | Partial | The next beginner variation offered after completion is linked, one tier higher and under the training-age ceiling. Automatic progression across every movement tree is unverified. See `engine/progressionJourney.test.ts`. |
| PR-016 | Long Eccentric Progression | Unverified | — |
| PR-017 | Pause Progression | Unverified | — |
| PR-018 | Density Progression Last | Unverified | — |
| PR-019 | Complexity Via Difficulty Metadata | Partial | One-tier progression limit verified for beginner hip bridge alternatives in progressionJourney.test.ts (CI #385); dislike swaps cannot bypass difficulty cap (CI #399). Automatic progression across all movement trees still requires evidence. |
| PR-020 | No Progression on Red Readiness | Implemented | prescriptionEngine.ts holds load increases on red, exerciseSwap.ts denies progression on non-green, exerciseSelector.ts progression bias only green; deloadRules.test.ts and missionWork.test.ts verify recovery/no progression; CI #366 passed |
| PR-021 | Power Progression Via Velocity Not Grind | Implemented | prescriptionEngine.ts prevents automatic power load increase, reduces load when prior RPE >6; deloadRules.test.ts verifies both cases; CI #366 passed |
| PR-022 | Mobility Standard Progression | Unverified | — |
| PR-023 | Unilateral Progression Independent | Unverified | — |
| PR-024 | Conditioning Duration Progression | Unverified | — |
| PR-025 | Standards Debt Progression | Unverified | — |
| PR-026 | Session Result Feeds Next Prescription | Unverified | — |
| PR-027 | Missed Session Does Not Auto-Progress | Unverified | — |
| PR-028 | Deload Week Volume Not Load First | Partial | deloadRules.test.ts verifies set reduction, load hold, regression safety and swap restriction; missionWork.test.ts verifies no progression evidence. Daily check-in history and consecutive calendar-day trigger added, CI #611 pending at review. Whole-set rounding and stronger safety regressions can exceed 5% load reduction. |
| PR-029 | Hypertrophy Accessory Rep Progression | Unverified | — |
| PR-030 | Progression Reason in Notes | Unverified | — |
| RG-001 | Pain Triggers Regression | Partial | A painful hip excludes the starter hip bridge and selects an eligible same-pattern replacement. Other joints and non-starter missions require further coverage. See `engine/progressionJourney.test.ts`. |
| RG-002 | Poor Movement Quality Triggers Regression | Partial | Explicit form breakdown blocks load increase, creates exercise-specific movement-quality regression recommendation and prevents progression credit. missionWork.test.ts passed CI #395. Automatic lower-load or easier-variation choice for all exercise families still outstanding. |
| RG-003 | Fatigue Modifies Accessories First | Unverified | — |
| RG-004 | Never Regress Entire Session for One Failure | Partial | Incomplete/form-broken working exercise holds its own load; completed other exercises retain their individual history. missionWork.test.ts and progressionJourney.test.ts passed CI #395. Complete multi-slot prescription comparison remains outstanding. |
| RG-005 | Replace Don't Delete | Unverified | — |
| RG-006 | Regression Chain First Option | Partial | exerciseSelector.ts prioritises the first eligible linked regression after two consecutive excessive-effort exposures; progressionJourney.test.ts verifies front squat to goblet squat, exclusion and newer evidence; CI #419 passed. Other triggers and library families require review. |
| RG-007 | Difficulty Step Down | Partial | exerciseSelector.ts attempts next lower difficulty when linked regression cannot be selected, preserving pattern/category and joint stress; exclusion case tested CI #419, exact fallback-tier assertion still outstanding. |
| RG-008 | ROM Regression Shorter Before Lighter | Unverified | — |
| RG-009 | Isometric Regression Under Pain | Unverified | — |
| RG-010 | Landmine Goblet Regression Shoulder | Unverified | — |
| RG-011 | Bilateral to Unilateral Not Reverse Under Pain | Unverified | — |
| RG-012 | Jump to Submax Hop Regression | Unverified | — |
| RG-013 | Throw to Rotate Regression | Unverified | — |
| RG-014 | Tempo Regression Slower | Unverified | — |
| RG-015 | RPE Target Regression | Unverified | — |
| RG-016 | Volume Regression Before Pattern Abandonment | Unverified | — |
| RG-017 | Equipment Regression Bodyweight | Partial | With only bodyweight available, a scheduled goblet squat becomes a bodyweight squat and the dashboard explains the substitution. Other patterns require further coverage. See `engine/progressionJourney.test.ts`. |
| RG-018 | Severe Pain Minimal Activation | Unverified | — |
| RG-019 | Moderate Pain Thorough Activation | Unverified | — |
| RG-020 | Session Continues After Regression | Unverified | — |
| RG-021 | Fallback Relaxation Order Fixed | Unverified | — |
| RG-022 | Contraindication Relaxation Last Resort | Unverified | — |
| RG-023 | Missed Exercise No Auto Regression | Partial | Skipped working sets retain the last recorded load and clear stale RPE and progression streaks. Exercise choice and all prescription dimensions are not verified. See `engine/missionWork.test.ts`. |
| RG-024 | Alternative Preserves Intent Pattern Equipment Class | Partial | Named alternatives preserve pattern and category, equipment and readiness eligibility; difficulty cannot increase on dislike or equipment alternatives. listedExercises.test.ts passed CI #399. Joint-stress comparison verified in graph-level eligibility test CI #405; latest shared replacement comparison pending. |
| RG-025 | Red Readiness Skill Regression | Unverified | — |
| RG-026 | Filler Removed Before Primary Regression | Unverified | — |
| RG-027 | Regression Documented in Reasons | Unverified | — |
| RG-028 | No Ego Load Under Pain | Unverified | — |
| RG-029 | Training Age Beginner Always Has Regression | Unverified | — |
| RG-030 | Acute Flare Isometric Day | Unverified | — |
| ES-001 | Rank By Movement Pattern First | Unverified | — |
| ES-002 | Rank By Primary Quality (Intent) | Unverified | — |
| ES-003 | Rank By Joint Stress Ceiling | Implemented | Legacy search and graph selection both reject joint stress over ceiling; graph-level fit no longer returns eligible based on other rank bonuses. exerciseSearch.safety.test.ts and listedExercises.test.ts passed CI #405. |
| ES-004 | Rank By Skill Requirement (Difficulty) | Unverified | — |
| ES-005 | Rank By Equipment Match | Unverified | — |
| ES-006 | Rank By Progression Level | Unverified | — |
| ES-007 | Rank By Regression Availability | Unverified | — |
| ES-008 | Rank By Athletic Transfer | Unverified | — |
| ES-009 | Rank By Hypertrophy Value | Unverified | — |
| ES-010 | Rank By Power Value | Unverified | — |
| ES-011 | Rank By Mobility Value | Unverified | — |
| ES-012 | Rank By Recovery Cost | Partial | sessionDensity.ts now filters amber filler fatigueCost <=50 and ranks by lower fatigue; targeted sessionTimeBudget.test.ts pending validation. |
| ES-013 | Exclude Contraindicated Exercises | Unverified | — |
| ES-014 | Category Filter When Blueprint Specifies | Unverified | — |
| ES-015 | Category Relaxation Second Fallback Step | Unverified | — |
| ES-016 | Primary Goal Filter Optional | Unverified | — |
| ES-017 | Weak Link Tissue Bias Lower Body | Unverified | — |
| ES-018 | Weak Link Tissue Bias Upper Body | Unverified | — |
| ES-019 | No Library Exercise Without Metadata | Partial | exerciseLibraryAudit.test.ts verified unique IDs, resolved references, required metadata and numerical ranges for 720 entries (CI #419). Four self-links removed, strict link test pending; semantic coaching accuracy and 618 cross-pattern links require review. |
| ES-020 | Same Intent Equipment Swap | Partial | Same-pattern and intent bodyweight substitution verified in progressionJourney.test.ts and listedExercises.test.ts, CI #399. Full equipment class and linked-first ranking across library unverified. |
| ES-021 | Joint Friendly Variant Preference Under Pain | Unverified | — |
| ES-022 | Duplicate Pattern Different Category Allowed | Unverified | — |
| ES-023 | Filler Pool Mission Specific | Unverified | — |
| ES-024 | Skip Filler If ID Used | Partial | sessionDensity.ts searches unused candidates rather than skipping whole filler slot; targeted duplicate exclusion test pending validation. |
| ES-025 | Intent Develop Lower Force | Unverified | — |
| ES-026 | Intent Develop Upper Force | Unverified | — |
| ES-027 | Intent Develop Power | Unverified | — |
| ES-028 | Intent Develop Capacity | Unverified | — |
| ES-029 | Intent Improve Mobility | Unverified | — |
| ES-030 | Popularity Not A Filter | Unverified | — |
| ES-031 | Curated Library Size Cap | Partial | Library contains 720 exercises, exceeding documented target 200–300 (CI #419). Preserve curated content pending individual review; no automatic deletion. |
| ES-032 | Alternatives Same Intent | Partial | Equipment and dislike alternatives require shared original intent; equipment substitution verified CI #399. Full linked alternative library and all callers still need coverage. |
| ES-033 | Higher Difficulty Never Auto Selected First | Unverified | — |
| ES-034 | Sled Exercise When Sled Available | Unverified | — |
| ES-035 | Bodyweight Warmup When No Sled | Unverified | — |
| ES-036 | Medicine Ball Throw Requires Equipment | Unverified | — |
| ES-037 | Barbell Strength Default Advanced | Unverified | — |
| ES-038 | Exercise Must Earn Library Place | Unverified | — |
| ES-039 | Filler Fatigue Score Cap Green | Partial | sessionDensity.ts ranks eligible green fillers by ascending fatigue cost, preserving intent/category preference; targeted green threshold test outstanding. |
| ES-040 | Selection Reason References Rank Basis | Unverified | — |
| FM-001 | Green Readiness Full Session | Unverified | — |
| FM-002 | Amber Readiness Reduce Accessories | Unverified | — |
| FM-003 | Amber Maintain Primary Lift | Unverified | — |
| FM-004 | Amber Reduce Conditioning | Unverified | — |
| FM-005 | Red Readiness Movement Quality Session | Unverified | — |
| FM-006 | Red Aerobic Recovery Bias | Unverified | — |
| FM-007 | Red Mobility Emphasis | Unverified | — |
| FM-008 | Sleep Penalty Threshold | Unverified | — |
| FM-009 | Energy Penalty Threshold | Unverified | — |
| FM-010 | Stress Penalty Threshold | Unverified | — |
| FM-011 | Soreness Penalty Threshold | Unverified | — |
| FM-012 | Pain Readiness Penalty | Unverified | — |
| FM-013 | High Fatigue Mission Time Penalty | Unverified | — |
| FM-014 | Low Readiness Fatigue Cost Penalty | Unverified | — |
| FM-015 | Short Time Set Reduction | Unverified | — |
| FM-016 | Red Readiness Set Reduction | Unverified | — |
| FM-017 | Amber Power Set Cap | Unverified | — |
| FM-018 | No Filler Red | Unverified | — |
| FM-019 | No Filler Short Time | Unverified | — |
| FM-020 | Red Session Minimum Exercise Count | Unverified | — |
| FM-021 | Fatigue Score Metadata Usage | Unverified | — |
| FM-022 | Recovery Score Tiebreak | Unverified | — |
| FM-023 | Motivation Low Minor Penalty | Unverified | — |
| FM-024 | Cumulative Red Two Days Deload | Implemented | readiness.ts resolves current red plus previous valid red session; decisionEngine.ts forces recovery; prescriptionEngine.ts reduces volume; deloadRules.test.ts passed CI #303; exact calendar-day wording in PR-028 remains separate |
| FM-025 | Green Two Days Progression Allowed | Unverified | — |
| FM-026 | Pain Moderate Volume Cut | Unverified | — |
| FM-027 | Severe Pain No High Joint Stress | Unverified | — |
| FM-028 | Accessory Before Primary Volume Cut Order | Partial | sessionDensity.ts orders filler, optional, accessory, secondary then primary cuts; sessionTimeBudget.test.ts verifies optional/filler removal and retained ramps; CI #324 passed. All other fatigue mutation paths still need review |
| FM-029 | Decision Engine Surfaces Limiting Factors | Unverified | — |
| FM-030 | Athlete Fatigue Cost Objective Weighting | Unverified | — |
| FM-031 | No Cramming Missed Volume | Partial | Saved elapsed assignments recorded once, priority carried forward without extra slots. Initial schedule persistence and missedSessionEvents tests passed CI #538; legacy carry-forward amount remains separate. |
| FM-032 | Missed Session Accessory Drop | Partial | Suppress filler and optional/generic accessory slots on first return after recent missed training; missedSessionEvents.test.ts CI #538. Foundation Week retains its dedicated starter path. |
| FM-033 | Weekly Hard Session Cap | Partial | readiness.ts shared seven-day mission-fatigue metadata count; decisionEngine.ts recovery gate; athleteJourney.test.ts and historyTime.test.ts; threshold 65 is existing provisional interpretation and gate is stricter than documented bias |
| FM-034 | Soreness High Eccentric Limit | Partial | Final eccentric limit above soreness 7; exerciseSelector.ts and exerciseSwap.ts exclude harder jump/land progression with soreness >7; CI #355 passed, targeted soreness tests pending |
| FM-035 | Readiness Calculated Not Entered | Unverified | — |
| CD-001 | Conditioning Owns Capacity Mission | Implemented | Aerobic intent preserved through competition peak and block archetypes; deloadRules.test.ts and competitionRules.test.ts CI #600. |
| CD-002 | No HIIT Filler On Strength Missions | Unverified | — |
| CD-003 | Low Soreness Finisher Allowed | Unverified | — |
| CD-004 | Zone 2 Default Intensity | Implemented | prescriptionEngine.ts final steady aerobic notes and RPE cap; deloadRules.test.ts verifies green/amber/red caps; CI #303 passed |
| CD-005 | Conditioning Complements Not Destroys | Unverified | — |
| CD-006 | Red Readiness No Hard Conditioning | Partial | red aerobic prescription RPE cap and duration; explosiveRestriction excludes power, sprint and impact; deloadRules.test.ts passed. Full conditioning-library intensity eligibility still needs review |
| CD-007 | Amber Conditioning Duration Cut | Implemented | prescriptionEngine.ts amber duration multiplier 0.75; deloadRules.test.ts verifies 20 to 15 min; CI #303 passed |
| CD-008 | High Low Weekly Placement | Unverified | — |
| CD-009 | Alactic Work Not Conditioning Category | Unverified | — |
| CD-010 | Lactic Intervals Sparingly | Unverified | — |
| CD-011 | Aerobic Base Debt Priority | Unverified | — |
| CD-012 | Conditioning After Strength Same Session | Unverified | — |
| CD-013 | Carry As Low Conditioning | Unverified | — |
| CD-014 | Sled Drag Blood Flow | Unverified | — |
| CD-015 | Conditioning Duration Cap By Time | Partial | steady aerobic time limit 35% for sessions under 60 minutes; actual total time bounded; nonsteady duration formats still need tests |
| CD-016 | No Conditioning Before Power | Unverified | — |
| CD-017 | Sport Specific Conditioning Future | Unverified | — |
| CD-018 | Conditioning Mission Fatigue Cost Low | Unverified | — |
| CD-019 | Interference Check Next Day | Unverified | — |
| CD-020 | Explain Conditioning Choice | Unverified | — |
| CD-021 | Mixed Conditioning FBB Optional | Unverified | — |
| CD-022 | EMOM Not Default Engine Pattern | Unverified | — |
| CD-023 | Row Bike Swim Equipment Filter | Unverified | — |
| CD-024 | Capacity Session Minimum Components | Unverified | — |
| CD-025 | Jamieson Middle Zone Avoidance | Unverified | — |
| MB-001 | Mobility Primer Every Force Session | Unverified | — |
| MB-002 | Loaded Mobility Over Passive Default | Unverified | — |
| MB-003 | Pain Mobility Activation Overlap | Unverified | — |
| MB-004 | Spinal Mobility Before Axial Load | Unverified | — |
| MB-005 | Hip Mobility Before Squat | Unverified | — |
| MB-006 | T Spine Before Overhead | Unverified | — |
| MB-007 | Ankle Mobility Before Jump | Unverified | — |
| MB-008 | Mobility Duration Prescription | Unverified | — |
| MB-009 | Red Readiness Expand Mobility | Unverified | — |
| MB-010 | Cooldown Mobility Last Block | Unverified | — |
| MB-011 | Mobility Mission Triple Block | Unverified | — |
| MB-012 | Standards Tracking Future | Unverified | — |
| MB-013 | CARs Low Fatigue Daily | Unverified | — |
| MB-014 | Squat Pattern Mobility ATG | Unverified | — |
| MB-015 | No Passive Only Session | Unverified | — |
| MB-016 | Mobility Tempo Slow | Unverified | — |
| MB-017 | Pain Severe Avoid End Range Load | Unverified | — |
| MB-018 | Warmup Category Duration | Unverified | — |
| MB-019 | Movement Prep Breathing | Unverified | — |
| MB-020 | Mobility Not Separate Day Required | Unverified | — |
| MB-021 | Joint Theme Mobility | Unverified | — |
| MB-022 | Shoulder Theme Mobility | Unverified | — |
| MB-023 | Hip Theme Mobility | Unverified | — |
| MB-024 | Mobility Filler Last Resort | Unverified | — |
| MB-025 | Explain Mobility Slot | Unverified | — |
| PW-001 | Power Early In Session | Partial | sessionAssembly.order.test.ts orderFreshPower helper; all assembly paths not yet verified |
| PW-002 | Low Rep Power Prescription | Unverified | — |
| PW-003 | Velocity Intent Note | Unverified | — |
| PW-004 | Stop When Output Drops | Unverified | — |
| PW-005 | Power Requires Green Or Amber | Unverified | — |
| PW-006 | Full Rest Power Sets | Implemented | prescriptionEngine.ts final rest floor; powerRules.test.ts green/amber |
| PW-007 | No Power Grind | Partial | prescriptionEngine.ts final RPE cap; powerRules.test.ts green/amber |
| PW-008 | Throw Without Med Ball Substitute | Unverified | — |
| PW-009 | Jump Joint Stress Caps | Unverified | — |
| PW-010 | Red Omit Max Jump | Partial | athleteJourney.test.ts excludes jump/sprint on red; maximal-jump coverage only |
| PW-011 | Olympic Derivative Difficulty Cap | Unverified | — |
| PW-012 | Power Progression Complexity Not Load | Unverified | — |
| PW-013 | Med Ball Throw Intent | Unverified | — |
| PW-014 | KB Swing Hinge Power | Unverified | — |
| PW-015 | Power Debt Mission Boost | Unverified | — |
| PW-016 | Plyometric Readiness Composite | Unverified | — |
| PW-017 | Power Mission Blueprint Minimum | Unverified | — |
| PW-018 | Contrast Training Not Auto | Unverified | — |
| PW-019 | Skill Power Locomotion | Unverified | — |
| PW-020 | Power Set Cap Amber | Implemented | prescriptionEngine.ts amber set cap; powerRules.test.ts |
| PW-021 | Shoulder Pain Throw Limit | Unverified | — |
| PW-022 | Lower Back Pain Olympic Limit | Unverified | — |
| PW-023 | Power Estimated Minutes Low | Unverified | — |
| PW-024 | Explosive Repeat Not Default | Unverified | — |
| PW-025 | Power Selection Reason | Unverified | — |
| ST-001 | Primary Strength After Power | Unverified | — |
| ST-002 | Primary Secondary Distinction | Unverified | — |
| ST-003 | Strength Tempo Default | Unverified | — |
| ST-004 | Strength Tempo Red Slow | Unverified | — |
| ST-005 | Strength RPE Default Advanced | Unverified | — |
| ST-006 | Strength RPE Beginner Cap | Unverified | — |
| ST-007 | Strength Sets Default | Unverified | — |
| ST-008 | Strength Rest Default | Unverified | — |
| ST-009 | Full ROM Bias ATG | Unverified | — |
| ST-010 | Identical Reps Standard | Unverified | — |
| ST-011 | Primary Maintained Amber | Unverified | — |
| ST-012 | Primary Reduced Red | Unverified | — |
| ST-013 | Pain Volume Strength | Unverified | — |
| ST-014 | Load From History | Unverified | — |
| ST-015 | Baseline Fallback | Unverified | — |
| ST-016 | Unilateral Strength Slot | Unverified | — |
| ST-017 | Posterior Chain Strength | Unverified | — |
| ST-018 | Push Pull Both Upper | Unverified | — |
| ST-019 | Accessory Strength Superset Block | Unverified | — |
| ST-020 | Hypertrophy Accessory RPE | Unverified | — |
| ST-021 | Grind Tempo Red | Unverified | — |
| ST-022 | Structural Balance Accessory | Unverified | — |
| ST-023 | No Max Single Default | Unverified | — |
| ST-024 | Time Limited Strength Note | Unverified | — |
| ST-025 | Strength Category Load Percent Only | Unverified | — |
| ST-026 | Landmine Regression Shoulder Press | Unverified | — |
| ST-027 | Goblet Regression Squat | Unverified | — |
| ST-028 | Trap Bar Hinge Friendly | Unverified | — |
| ST-029 | Strength Mission Never Zero | Unverified | — |
| ST-030 | Explain Strength Prescription | Unverified | — |
| RC-001 | Sleep Primary Recovery Input | Unverified | — |
| RC-002 | Stress Competes With Recovery | Unverified | — |
| RC-003 | Soreness Tissue Feedback | Unverified | — |
| RC-004 | Energy Available Output | Unverified | — |
| RC-005 | Motivation Adherence Factor | Unverified | — |
| RC-006 | Recovery Is Not Rest Day Only | Unverified | — |
| RC-007 | Missed Session No Cramming | Unverified | — |
| RC-008 | Missed Session Preserve High Priority | Unverified | — |
| RC-009 | Missed Accessory No Auto ReAdd | Unverified | — |
| RC-010 | Training Debt Surfaces In Decision | Unverified | — |
| RC-011 | Debt Does Not Multiply Volume | Unverified | — |
| RC-012 | Completed Objective Removed | Partial | sessionProgressUpdates.ts completed objectives and debt resolution; decisionEngine.ts separates extra recovery-movement from completed missions; deloadRules.test.ts verifies recovery identity (CI #366), full historical debt tests pending |
| RC-013 | Deferred Objective Lower Priority | Unverified | — |
| RC-014 | Green Readiness Recovery Adequate | Unverified | — |
| RC-015 | Two Red Days Mobility Mission | Unverified | — |
| RC-016 | Low Soreness Conditioning Aids Recovery | Unverified | — |
| RC-017 | Breathing Cooldown Recovery | Unverified | — |
| RC-018 | Session Results Update Performance | Unverified | — |
| RC-019 | RPE History Informs Recovery Need | Unverified | — |
| RC-020 | Pain Report Improves Coaching | Unverified | — |
| RC-021 | Weekly Queue Not Calendar | Unverified | — |
| RC-022 | Recovery Cost Objective Metadata | Unverified | — |
| RC-023 | In Season Maintain Not Build | Unverified | — |
| RC-024 | Off Season Build Capacity | Unverified | — |
| RC-025 | Habit Maintenance Red Day | Unverified | — |
| RC-026 | Readiness Limiting Factors Exposed | Unverified | — |
| RC-027 | Time Available Recovery Constraint | Unverified | — |
| RC-028 | Merge Objectives When Time Poor | Unverified | — |
| RC-029 | Drop Low Priority When Overloaded | Unverified | — |
| RC-030 | Long Term Sustainability Default | Unverified | — |
| AD-001 | Pain Never Stops Session | Unverified | — |
| AD-002 | Pain Severity Tier Moderate | Unverified | — |
| AD-003 | Pain Severity Tier Severe | Unverified | — |
| AD-004 | Pain Upper Back Maps Shoulder Stress | Unverified | — |
| AD-005 | Reduce Load Under Pain | Unverified | — |
| AD-006 | Reduce ROM Under Pain | Unverified | — |
| AD-007 | Swap Lower Stress Same Pattern | Unverified | — |
| AD-008 | Preserve Mission Under Pain | Unverified | — |
| AD-009 | Pain Lower Force Score Penalty | Unverified | — |
| AD-010 | Pain Upper Force Score Penalty | Unverified | — |
| AD-011 | Pain Knee Power Penalty | Unverified | — |
| AD-012 | Equipment Unavailable Swap | Unverified | — |
| AD-013 | Equipment Intent Match Priority | Unverified | — |
| AD-014 | Need Alternative User Initiated | Unverified | — |
| AD-015 | Injury History Contraindication | Unverified | — |
| AD-016 | Acute Injury Protocol Future | Unverified | — |
| AD-017 | Missed Main Lift Preserve Intent | Unverified | — |
| AD-018 | Missed Accessory Drop | Unverified | — |
| AD-019 | Poor Readiness Skill Mobility Keep | Unverified | — |
| AD-020 | Explain Every Adaptation | Unverified | — |
| AD-021 | Pain Activation Reason Copy | Unverified | — |
| AD-022 | Relaxation Reason Copy | Unverified | — |
| AD-023 | State Change Regenerate Session | Unverified | — |
| AD-024 | Available Minutes Session Cap | Implemented | sessionDensity.ts fits estimates to available minutes, including upper rest ranges, repeated timed work and interval duration; sessionTimeBudget.test.ts, sessionSets.test.ts and seven athlete journeys CI #600. Estimates are not measured elapsed time. |
| AD-025 | Preference Lowest Priority | Unverified | — |
| AD-026 | Safety Highest Priority | Unverified | — |
| AD-027 | Recovery Second Priority | Unverified | — |
| AD-028 | Method Before Mission Change | Unverified | — |
| AD-029 | Format Pain Summary Decision | Unverified | — |
| AD-030 | No Pain Shaming Copy | Unverified | — |
| AD-031 | Bilateral Pain Both Sides | Unverified | — |
| AD-032 | Neck Pain Limit Overhead | Unverified | — |
| AD-033 | Ankle Pain Limit Jump Sprint | Unverified | — |
| AD-034 | Hip Pain Limit Deep Squat | Unverified | — |
| AD-035 | Training Debt Adaptation Not Panic | Unverified | — |
| DT-001 | Default Train Unless Acute Medical | Unverified | — |
| DT-002 | Acute Medical Block | Unverified | — |
| DT-003 | Pain Is Not No Train | Unverified | — |
| DT-010 | Green Branch Full Session | Unverified | — |
| DT-011 | Amber Branch Partial Trim | Unverified | — |
| DT-012 | Red Branch Quality Session | Unverified | — |
| DT-013 | Readiness Calculated From Observables | Unverified | — |
| DT-014 | Limiting Factors Propagate | Unverified | — |
| DT-015 | Red Mission Swap Consideration | Unverified | — |
| DT-020 | Mission ID Maps Blueprint | Unverified | — |
| DT-021 | Blueprint Block Order Immutable | Unverified | — |
| DT-022 | Core Components Before Filler Flag | Unverified | — |
| DT-040 | Debt Boosts Mission Score | Implemented | decisionEngine.ts adds debtBoostForObjective; objectivePlanner.ts includes persisted debt priority and weekly slot allocation; objectivePlanner.rules.test.ts verifies priority changes without extra slots (CI #516). Debt calibration itself remains provisional. |
| DT-041 | Debt Reason In Decision | Unverified | — |
| DT-042 | Active Objectives Pending First | Partial | decisionEngine.ts and weekMissionOrdering.ts prioritize pending, then deferred, excluding dropped and completed missions to avoid extra volume. objectivePlanner.rules.test.ts passed CI #516. Deliberate recovery fallback rather than repeating completed objectives. |
| DT-043 | Low Time Penalize High Fatigue Mission | Unverified | — |
| DT-044 | Low Readiness Penalize Fatigue Cost | Unverified | — |
| DT-045 | Default Mission Reason | Unverified | — |
| DT-030 | Pain Activation First | Implemented | `painAdaptation.ts` selects eligible activation drills. `sessionAssembly.ts` places them first and removes duplicates. Both starter and standard sessions are covered in `engine/listedExercises.test.ts`. |
| DT-031 | Joint Stress From Pain Map | Unverified | — |
| DT-032 | Weak Link Primer No Pain | Unverified | — |
| DT-033 | Upper Back Shoulder Coupling | Unverified | — |
| DT-050 | Required Slot Resolution | Unverified | — |
| DT-051 | Primary Strength Prescription | Unverified | — |
| DT-052 | Zero Match Emergency | Partial | Same mission-specific fallback as SB-021; unrelated work must not falsely complete original mission. Dedicated zero-match tests outstanding. |
| DT-053 | Deduplicate Before Add | Unverified | — |
| DT-060 | Accessory After Primary Built | Unverified | — |
| DT-061 | Carry Anti Rotation Required | Unverified | — |
| DT-062 | Robustness In Accessory Pool | Unverified | — |
| DT-063 | Trim Accessories Before Primary Under Fatigue | Unverified | — |
| DT-070 | Filler If Under 85 Percent Time | Unverified | — |
| DT-071 | Trim If Over Time | Implemented | sessionDensity.ts bounds estimated workout duration, includes upper-bound rest and duration estimates. sessionSets.test.ts and seven athlete journeys CI #600. Estimates are not measured elapsed time. |
| DT-072 | Short Session Set Cap | Unverified | — |
| DT-080 | Capacity Mission Conditioning Primary | Partial | Conditioning is retained through competition taper and aerobic block archetypes; primary mission completion capped by actual primary work, including timed shortfalls. competitionRules.test.ts and missionWork.test.ts CI #600. Legacy role-less records and no-primary selection require further coverage. |
| DT-081 | Force Mission Conditioning Optional | Unverified | — |
| DT-082 | Red No Hard Conditioning | Unverified | — |
| DT-090 | Minimum Reasons Set | Unverified | — |
| DT-091 | Pain Adaptation Reasons | Unverified | — |
| DT-092 | Filler Reason | Unverified | — |
| DT-093 | Selection Reason Per Exercise | Unverified | — |
