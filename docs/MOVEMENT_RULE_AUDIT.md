# Movement rule audit

Source: `knowledge/movement-library/movement-engine-rules.md`. This register covers the 86 movement rules separately from the 405 coaching rules in `COACHING_RULE_AUDIT.md`. Implemented means the specific rule has code and evidence, not that the entire training system is validated. Partial identifies a remaining integration or test gap. Do not relax safety constraints just to meet legacy fallback wording.

| Rule | Name | Status | Evidence / gap |
|---|---|---|---|
| M001 | Pattern Before Tool | Unverified | Review against live engine and targeted tests required. |
| M002 | Requirements Precede Search | Unverified | Review against live engine and targeted tests required. |
| M003 | Component Pattern Binding | Unverified | Review against live engine and targeted tests required. |
| M004 | Quality Dimensions Inform Selection | Unverified | Review against live engine and targeted tests required. |
| M005 | Athletic Qualities Tag Requirements | Unverified | Review against live engine and targeted tests required. |
| M006 | Intent Travels With Pattern | Unverified | Review against live engine and targeted tests required. |
| M007 | No Orphan Exercises | Unverified | Review against live engine and targeted tests required. |
| M008 | Difficulty Follows Progression Level | Implemented | exerciseSelector.ts and exerciseGraph.ts hard upper level/skill ceiling; movementRules.test.ts #446. |
| M009 | Prep Is Training | Unverified | Review against live engine and targeted tests required. |
| M010 | Movement Context Assembly | Unverified | Review against live engine and targeted tests required. |
| M011 | Pain Does Not Cancel Intent | Unverified | Review against live engine and targeted tests required. |
| M012 | Pain Threshold Gate | Implemented | evaluateMovementQuality rejects pain >3; movementRules.test.ts and gate code #446. |
| M013 | Monitor Zone Pain | Unverified | Review against live engine and targeted tests required. |
| M014 | Pain Routes To Return Blueprint | Unverified | Review against live engine and targeted tests required. |
| M015 | Pain Area To Contraindication Map | Unverified | Review against live engine and targeted tests required. |
| M016 | Activation Before Load | Unverified | Review against live engine and targeted tests required. |
| M017 | Same Lesson Lighter Tool | Unverified | Review against live engine and targeted tests required. |
| M018 | Zero Pain For Progression | Implemented | shouldProgressMovement rejects nonzero pain; movementRules.test.ts #446. |
| M019 | Pain Forces Global Low Stress | Unverified | Review against live engine and targeted tests required. |
| M020 | Intent-Preserving Fallback Order | Unverified | Review against live engine and targeted tests required. |
| M021 | Gate Eccentric Control | Partial | Control gate tested #446; specific observed control issue recorded by logger, blocks progression, and next prescription restores controlled tempo (#469). Complete measured assessment integration remains outstanding. |
| M022 | Gate Position Integrity | Partial | Position gate tested #446; progressionJourney.test.ts verifies observed position failure triggers linked regression and controlled tempo (#469). Starter-specific regression pending latest CI. |
| M023 | Gate Repeatability | Partial | Repeatability gate tested #446; progressionJourney.test.ts verifies explicit repeatability issue reduces sets (#469). |
| M024 | Gate Pain-Free Dimension | Implemented | Pain-free dimension gate tested in movementRules.test.ts #446. |
| M025 | All Gates Must Pass | Implemented | evaluateMovementQuality gates.every and shouldProgressMovement check; all six failure tests #446. |
| M026 | Overall Score Threshold | Partial | Overall score >=7 plus complete observations in shouldProgressMovement; targeted boundary test still needed. |
| M027 | Stable Sessions Requirement | Implemented | Two stable sessions required; movementRules.test.ts verifies one session rejected #446. |
| M028 | ROM Minimum Standard | Partial | ROM gate tested #446; specific range issue produces controlled-range cue and regression selection (#469). Automatic ROM-specific prep outstanding. |
| M029 | Stability Under Load | Implemented | Stability below 7 maps to skill demand gate; tested #446. |
| M030 | Quality Fail Triggers Regression Check | Implemented | Failed explicit quality gates return shouldRegressMovement true; all six tested #446. |
| M031 | Blueprint Base Requirements | Unverified | Review against live engine and targeted tests required. |
| M032 | Requirement Priority Tiers | Unverified | Review against live engine and targeted tests required. |
| M033 | Athletic Foundation Entry | Unverified | Review against live engine and targeted tests required. |
| M034 | Longevity Age Routing | Unverified | Review against live engine and targeted tests required. |
| M035 | Goal To Blueprint Map | Unverified | Review against live engine and targeted tests required. |
| M036 | Performance Fresh Patterns | Unverified | Review against live engine and targeted tests required. |
| M037 | Hyrox Station Coverage | Unverified | Review against live engine and targeted tests required. |
| M038 | Fat Loss Strength MEV | Unverified | Review against live engine and targeted tests required. |
| M039 | Requirement Rationale Required | Unverified | Review against live engine and targeted tests required. |
| M040 | Min Max Progression Bounds | Partial | Upper difficulty cap enforced and readiness caps coherent, tested #446; minimum bound is not a hard constraint yet. |
| M041 | Progression Level Scale | Unverified | Review against live engine and targeted tests required. |
| M042 | Training Age Cap | Unverified | Review against live engine and targeted tests required. |
| M043 | Regress On Gate Fail | Partial | Gate failure triggers regression decision (#446); explicit quality observation triggers eligible linked regression in live engine, progressionJourney.test.ts #469. Numeric assessment integration outstanding. |
| M044 | Regress On Pain Above Three | Unverified | Review against live engine and targeted tests required. |
| M045 | Green Readiness For Progression | Unverified | Review against live engine and targeted tests required. |
| M046 | No Skip-Level Progression | Implemented | Assessment must match current level; tree endpoints ordered and no wrong-direction links; movementRules.test.ts #446. |
| M047 | Red Readiness Regression | Unverified | Review against live engine and targeted tests required. |
| M048 | Eccentric Fail Prescription Response | Partial | prescriptionEngine.ts sets controlled tempo for prior control failure; movement issue pathway tested #469. Specific eccentric observation and alternative range response require more tests. |
| M049 | Repeatability Fail Volume Cut | Partial | prescriptionEngine.ts reduces working sets for repeatability issue; progressionJourney.test.ts verifies next prescription volume reduction (#469). |
| M050 | Position Fail Complexity Cut | Partial | Position issue triggers appropriate linked regression and controlled tempo; progressionJourney.test.ts #469. No guarantee of a replacement in every family. |
| M051 | Readiness Progression Cap Table | Partial | Readiness requirement cap table green 5 amber 3 red 2; red cap tested #446; full tier tests outstanding. |
| M052 | Red Readiness Low Joint Stress | Unverified | Review against live engine and targeted tests required. |
| M053 | Amber Readiness Moderate Stress Default | Unverified | Review against live engine and targeted tests required. |
| M054 | Readiness Difficulty Derivation | Unverified | Review against live engine and targeted tests required. |
| M055 | Red Readiness No Fillers | Unverified | Review against live engine and targeted tests required. |
| M056 | Readiness In Movement Context | Implemented | Live buildSession passes actual readiness tier into movement requirements; movementRules.test.ts verifies override #446. |
| M057 | Mission Pattern Weights | Unverified | Review against live engine and targeted tests required. |
| M058 | Athletic Debt Boost | Unverified | Review against live engine and targeted tests required. |
| M059 | Pain Pattern Deprioritization | Unverified | Review against live engine and targeted tests required. |
| M060 | Fresh Required Score Boost | Unverified | Review against live engine and targeted tests required. |
| M061 | Descending Score Sort | Unverified | Review against live engine and targeted tests required. |
| M062 | Fresh Required Flag | Unverified | Review against live engine and targeted tests required. |
| M063 | Red Defer Fresh Required | Implemented | Red fresh-required requirements marked optional; tested #446. |
| M064 | Hybrid Optional Power | Unverified | Review against live engine and targeted tests required. |
| M065 | Running Strides Fresh | Unverified | Review against live engine and targeted tests required. |
| M066 | No Power Max On Red | Unverified | Review against live engine and targeted tests required. |
| M067 | Per-Joint Stress From Check-In | Unverified | Review against live engine and targeted tests required. |
| M068 | Joint Stress Ordinal Filter | Implemented | Graph hard joint-stress ordinal filter tested listedExercises.test.ts #405 and movement-specific ceiling compiled #446. |
| M069 | Low Readiness Moderate Back Hip | Unverified | Review against live engine and targeted tests required. |
| M070 | Requirement Max Joint Stress | Partial | Requirement ceiling applied alongside per-joint ceiling in graph and selector; #446 passed; targeted competing-limit test pending. |
| M071 | Core Maps To Brace | Unverified | Review against live engine and targeted tests required. |
| M072 | Mobility Maps To Locomotion | Unverified | Review against live engine and targeted tests required. |
| M073 | Canonical Pattern In Ranking | Unverified | Review against live engine and targeted tests required. |
| M074 | Search Uses Raw Pattern Tag | Unverified | Review against live engine and targeted tests required. |
| M075 | One Exercise Per Session | Unverified | Review against live engine and targeted tests required. |
| M076 | Pattern Diversity In Emergency Fallback | Unverified | Review against live engine and targeted tests required. |
| M077 | Top Four Pattern Summary | Unverified | Review against live engine and targeted tests required. |
| M078 | Built Session Reasons Array | Unverified | Review against live engine and targeted tests required. |
| M079 | Explain Readiness Score | Unverified | Review against live engine and targeted tests required. |
| M080 | Explain Blueprint Selection | Unverified | Review against live engine and targeted tests required. |
| M081 | Explain Search Relaxation | Unverified | Review against live engine and targeted tests required. |
| M082 | Explain Skipped Components | Unverified | Review against live engine and targeted tests required. |
| M083 | Explain Pain Activation | Unverified | Review against live engine and targeted tests required. |
| M084 | Explain Gate Messages | Partial | adaptationEngine.ts explains actual reported movement issue in regression flags; progressionJourney.test.ts #469. Numerical assessment gate message integration still outstanding. |
| M085 | Explain Session Density | Unverified | Review against live engine and targeted tests required. |
| M086 | Explain Final Session Stats | Unverified | Review against live engine and targeted tests required. |
