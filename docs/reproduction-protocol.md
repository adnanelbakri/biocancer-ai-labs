# BioCancer AI Labs: an open synthetic research toolkit for methods in cancer-interception research

## Reproduction protocol and technical report | toolkit v0.1.0

**Version:** 0.1.0, prepared 30 December 2026. **Software DOI (v0.1.0):** [10.5281/zenodo.25795417](https://doi.org/10.5281/zenodo.25795417). **Evidence snapshot:** commit [0592f555e1710fe6a4f1a9fd904b6fa69218700b](https://github.com/adnanelbakri/biocancer-ai-labs/commit/0592f555e1710fe6a4f1a9fd904b6fa69218700b). The internal report schema remains version 4.0, referring to the BioCancer.ai V4 extraction; the first software release number is 0.1.0. No new experimental or clinical result is claimed.

### Abstract

**Background.** Translating comparative biological observations into human research questions requires explicit causal assumptions, reproducibility, and a separation between hypothesis generation and therapeutic or predictive evidence. **Methods.** We describe an open research software toolkit built from the publicly delivered BioCancer.ai V4 sandbox. Four contrived two-stratum, two-group data tables illustrate direct standardization, mixture sensitivity, model-dependent uncertainty and preset forecast evaluation. Three supplementary toys illustrate spatial clustering, prevalence-dependent predictive values and changes in discrimination under domain shift. The toolkit also includes a classical simulation of Bernoulli-distribution overlap, authored biomimetic narratives and trilingual JSON/PDF reporting. **Results.** At the default settings, the first case reverses from a crude contrast of +7.6 percentage points to −5.0 after standardization. All four constructed cases exhibit a default sign reversal. Eight automated tests pass under Node.js 20 and 24 in GitHub CI; a separate local rerun under Node.js 24 passes the same suite. **Conclusion.** The toolkit is a bounded methodological teaching and falsification environment, not a medical model or a validation of cancer interception, biomarkers, interventions, clinical predictive performance, AI discovery or quantum advantage.

### 1. Purpose and scope

Reproduce the exact published numerical examples, distinguish crude and standardized associations, test how the selected target distribution changes interpretation, and make assumptions and limitations independently inspectable. The wider aim is to inform well-governed cancer-interception research questions. All counts, event rates, group allocations and forecasts in this software are invented. The named biological and disease contexts provide inspiration, not data, treatment indications or clinical evidence. The code includes no patient records, no clinical recruitment, no model training, no live language-model inference, no quantum hardware or proprietary production system.

| Case ID | Illustrative context | Comparative prompt |
|---|---|---|
| BC-1 | Barrett's esophagus | Bowhead whale / DNA repair |
| BC-2 | Persistent HPV | Elephant / selective cell death |
| BC-3 | Cell competition | Naked mole-rat / extracellular matrix |
| BC-4 | Airway repair | Thale cress / tissue regeneration |

The context-specific references are recorded in `data/scenarios.json`. These citations identify source ideas; no parameter is estimated from them. The 39 public document links in `data/publications.json` are contextual resources, not independently peer-reviewed outputs or a systematic evidence synthesis.

### 2. Numerical protocol

Each case contains two synthetic groups A and B of 1,000 records each. Low/high strata totals are controlled by an integer input m (percent high in A, percent low in B). Let q = m/100 and w be the high-stratum weight in a shared target population. Fixed within-stratum event probabilities for A-low, A-high, B-low and B-high are:

| Case | A-low | A-high | B-low | B-high | Preset forecasts in same order |
|---|---:|---:|---:|---:|---|
| 1 | .04 | .24 | .08 | .30 | .06, .21, .08, .28 |
| 2 | .09 | .28 | .12 | .32 | .10, .26, .12, .30 |
| 3 | .06 | .30 | .07 | .32 | .08, .29, .10, .27 |
| 4 | .07 | .19 | .06 | .25 | .05, .20, .06, .22 |

The crude contrast is (1−q) p_A,low + q p_A,high − q p_B,low − (1−q) p_B,high. The standardized association is (1−w)(p_A,low−p_B,low) + w(p_A,high−p_B,high). A reversal is defined by a strictly negative product of the two contrasts. The estimand is a weighted association, not a causal effect. Even adjustment for observed strata would require a well-defined intervention, consistency, conditional exchangeability, positivity and a suitable target population to support a causal interpretation. Selection bias and unmeasured confounding are not eliminated by this exercise.

Wilson cell-level 95% intervals are calculated with z=1.959964. Independently assigned Beta(0.5, 0.5) priors and a binomial likelihood produce a Beta(y+0.5,n−y+0.5) posterior for each cell. The software simulates 4,096 draws per report via a deterministic LCG32, Box–Muller and Marsaglia–Tsang gamma-ratio method. The seed is 7391 + 197×case_index + m + 101×target_percent (0-based case_index); the default BC-1 seed is 12521. The weighted differences are summarized using the median and an approximate equal-tail 95% interval by fixed order statistics. The fraction below zero describes the posterior under this artificial model and finite sampling, not a probability that a medical intervention works.

Preset, cell-level forecasts are assessed on the same fabricated records using rank-based AUC with half-credit for ties, Brier loss, mean calibration gap and log loss. No training or independent holdout occurs. The two-qubit overlap demonstration computes an exact classical state vector with probability P(arm=1) = [1−Σ_y√(P_A(y)P_B(y))]/2. It operates on standardized Bernoulli probabilities, is excluded from inference, and establishes no practical quantum capability.

### 3. Reproduce from a clean checkout

Requirements: Git, Node.js 20+ (tested on Node.js 20 and 24 in CI), and optionally Python 3 for the local web interface. No npm dependencies or network data are needed after obtaining the repository.

```bash
git clone https://github.com/adnanelbakri/biocancer-ai-labs.git
cd biocancer-ai-labs
git checkout --detach 0592f555e1710fe6a4f1a9fd904b6fa69218700b
node --version
node --test tests/*.test.js
node run.js 80 50 /tmp/biocancer-v4-recomputed.json
cmp examples/v4-reference.json /tmp/biocancer-v4-recomputed.json
```

A successful comparison is silent. The command produces 12 localized complete reports (four cases × EN/FR/AR). The supported deterministic grid consists of m=10,20,…,90 and target=0,10,…,100 across four cases, i.e. 396 basic count/contrast combinations. This is not a claim that the full Bayesian simulation was run at every grid point; posterior, forecast, quantum and locale invariants are tested for the 12 default reports. Invalid inputs are tested for rejection. The browser test is separate:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/browser/`. Confirm all four cases, switch EN/FR/AR, vary inputs, export JSON and PDF, and compare the numerical JSON against the CLI output for the same settings. Inspect mixed-script text, Arabic right-to-left layout, font rendering and the five-page A4 PDF (text is rasterized; embedded JSON is machine-readable). The new independent browser wrapper has not yet been visually validated end-to-end. Track the review in [issue #1](https://github.com/adnanelbakri/biocancer-ai-labs/issues/1). Do not use any real patient data.

### 4. Default numerical results

The default is m=80%, w=50%. Every case is a separate 2,000-record construction, not a pooled cohort.

| Case | Crude A−B (pp) | Standardized A−B (pp) | Posterior median (pp) | Approx. 95% posterior interval (pp) | Preset AUC | Brier loss |
|---|---:|---:|---:|---:|---:|---:|
| BC-1 | +7.6 | −5.0 | −4.918 | [−8.785, −1.079] | 0.6805 | .12768 |
| BC-2 | +8.2 | −3.5 | −3.466 | [−7.900, +0.654] | 0.6441 | .15304 |
| BC-3 | +13.2 | −1.5 | −1.443 | [−5.586, +2.681] | 0.6935 | .13813 |
| BC-4 | +6.8 | −2.5 | −2.498 | [−6.305, +1.453] | 0.6615 | .10955 |

**Worked reference (BC-1).** A-low: 8/200; A-high: 192/800; B-low: 64/800; B-high: 60/200. Crude rates A=20.0%, B=12.4%; shared equal-weight rates A=14.0%, B=19.0%. The zero-crude-contrast mixture occurs at A-high=61.90476% (and B-high=38.09524%). The posterior fraction below zero is 0.9938965 for the artificial counts, with exactly 4,096 draws. It is not a clinical probability. The fourth case has discordant within-stratum contrasts; even the standardized result changes sign if the target high-stratum weight crosses 14.28571%. Thus the target mixture is substantive, not merely a presentation choice.

### 5. Supplementary demonstrations

| Module | Setup | Reproduced default output | Interpretation boundary |
|---|---|---|---|
| Spatial | 16×16 lattice, 32 occupied cells, 50% placed near center, seed 73; 499 random assignments; horizontal/vertical contacts | 26 contacts vs exact uniform expectation 7.294; 0 of 499 null scores ≥ observed; corrected Monte Carlo p=(1+0)/500=.002 | Construction creates clustering; not a tissue image, tumor mechanism, or in-vivo observation |
| Population | 10,000 synthetic individuals, prevalence 1%, sensitivity 80%, specificity 97% | TP 80, FP 297, FN 20, TN 9,603; PPV 21.22%, NPV 99.79%; 377 positives flagged | Illustrates denominator dependence; not a validated test or screening program |
| Domain shift | Two site groups, fixed binary site-based score, 1,000 cases + 1,000 negatives per comparison | AUC .80 in constructed pooled mix, .35 under changed mix, .50 within site | Demonstrates site-composition confounding; no external patient cohort |

### 6. Reproducibility evidence and limits

GitHub Actions [run 52754749875](https://github.com/adnanelbakri/biocancer-ai-labs/actions/runs/52754749875) completed successfully for both Node 20 and Node 24, with each executing the eight-test suite. An additional Node 24.24.0 test rerun matched the public Git object hashes for the computational modules, input, runner, tests and reference JSON. The repository records prior independent Canvas-compatible generation of EN/FR/AR reports and embedded JSON checks; it does not establish a fresh browser-platform visual assessment. Browser testing remains open. The tests primarily exercise invariants built into the chosen model and regression fixtures; they are not independent scientific validation.

Main limitations: deliberately constructed event rates, no missingness or sampling design, two strata only, independence assumed, unmeasured confounding/selection bias not modelled, prior sensitivity not established, Monte Carlo precision limited, no out-of-sample model, no real biological data, no clinical evaluation, and no quantum processor. Numerical tests do not validate narrative biological hypotheses, PDF accessibility or live AI extraction. The spatial and site-shift parameters are pedagogical and should not be extrapolated to tissue or clinical settings. Proposed further work: independent replication, a confounding scenario with known simulated ground truth, browser regression and Arabic layout tests, alternative target distributions, and a separate ethically governed human research protocol with a clearly stated estimand and external validation strategy.

### 7. Availability, accountability and citation

The immutable evidence snapshot and code are available at [GitHub](https://github.com/adnanelbakri/biocancer-ai-labs/commit/0592f555e1710fe6a4f1a9fd904b6fa69218700b). Release documentation and metadata are separate from that original computational snapshot. The release tag is v0.1.0; use the [release record](https://github.com/adnanelbakri/biocancer-ai-labs/releases/tag/v0.1.0) for versioned citation. The repository publishes original controlled materials under MIT; the license does not relicense third-party citations, brands, partner IP or material outside the repository. No patient data or proprietary materials are required. The software DOI was registered after the GitHub release: [10.5281/zenodo.25795417](https://doi.org/10.5281/zenodo.25795417). This is an archived software release, not a journal peer-reviewed article. Software citation metadata identifies Adnan El Bakri as the confirmed creator for this release. Contributions and credit can be documented in future versions; no additional author, affiliation, funding source, conflict-of-interest declaration or ethics approval is asserted by this report. The separate [BioCancer Causal Lab](https://github.com/adnanelbakri/biocancer-causal-lab) is complementary and has its own citation context, not part of this software snapshot.

### 8. Method reference pointers

The public implementation supplies method links for direct standardization ([epidemiological methods](https://pmc.ncbi.nlm.nih.gov/articles/PMC2652882/)), [Wilson intervals](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm), [Brier loss](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html) and the [RY rotation formula](https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.RYGate). Biological context references are listed in `data/scenarios.json`; this report does not independently review or endorse all biological claims in those sources. The numerical results are software outputs from constructed tables and entirely distinct from any clinical evidence in those references.
