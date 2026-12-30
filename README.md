# BioCancer AI Labs · Open research toolkit

[![DOI v0.1.0](https://zenodo.org/badge/DOI/10.5281/zenodo.25795417.svg)](https://doi.org/10.5281/zenodo.25795417)

**Citable software release v0.1.0:** [GitHub release](https://github.com/adnanelbakri/biocancer-ai-labs/releases/tag/v0.1.0) · [Version DOI 10.5281/zenodo.25795417](https://doi.org/10.5281/zenodo.25795417)

**A collaborative research initiative to advance cancer interception.**
**Synthetic datasets only · Research and educational software · No clinical use.**

This repository is a reproducible extraction of publicly delivered scientific and technical material from [BioCancer.ai V4](https://www.biocancer.ai/), published December 29, 2026. Its purpose is to let researchers, developers, engineers, clinicians and students inspect, rerun, challenge and improve methods in transparent, bounded experiments. It is not the proprietary production platform, a clinical model, proof of an intervention's efficacy, or a claim that cancer can be intercepted in a given year.

## Reproduce the website's research sandbox

Requires Node.js 20+ (tested initially with Node 24) and Python 3 for the optional local web server. No npm dependencies, accounts, credentials or external data.

```bash
node run.js 80 50 examples/v4-reference.json
node --test tests/*.test.js
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/browser/ to interact with the four synthetic research cases, switch report language (EN, FR, AR), vary the baseline mixture and target population, and export JSON and a five-page PDF with an attached JSON report. The browser utility does not need the original site's images. Its PDF generator uses canvas text rendered into images, so the PDF text is rasterized; the JSON is machine-readable. This is a local teaching interface, not a deployed API.

## What is reproducible today?

| Research component | Files | Scope |
|---|---|---|
| Causal and statistical sandbox | `src/investigate.js`, `data/scenarios.json` | Four constructed scenarios with EN/FR/AR definitions, Wilson intervals, common-weight standardization, sensitivity, posterior simulation, fixed forecast scores |
| Biomimetic narrative | `data/scenarios.json` | Published functional analogies, competing explanations and references; the LLM text is authored, not generated live |
| Classical quantum demonstration | `src/investigate.js` | Exact state-vector overlap calculation for two Bernoulli distributions, excluded from inference |
| Spatial tissue toy model | `src/research-models.js` | Seeded grid and 499 null permutations |
| Population denominator model | `src/research-models.js` | Constructed confusion matrix, predictive values and denominators |
| Domain-shift model | `src/research-models.js` | Illustrative two-site AUC under fixed assumptions |
| Five-page report builder | `src/report.js`, `browser/` | Local canvas/PDF rendering, links and embedded JSON |
| Knowledge and citations | `data/publications.json`, `docs/research-library.md` | 10 public editorial investigations, 3 pilot dossiers, 39 language-specific public PDF links and their cited sources |
| Independent Python example | [Causal Lab](https://github.com/adnanelbakri/biocancer-causal-lab) | Separate MIT-licensed teaching experiment; 4,000 repeated simulations and tested standardization |

In the exact reference case `BC-1-80-50`, the site V4 constructed table gives a crude association of +7.6 percentage points and a standardized association of −5.0 points. These are illustrative values, not estimated medical effects. The analytical and Monte Carlo outputs in this repository are not clinical validation; source references provide context rather than parameter estimation. The tests exercise all 396 supported combinations of case, exposure mix and target mix and verify numerical invariants and locale consistency. Reference JSON is generated locally by the command above.

## Research agenda for 2027

We invite contributions to scientifically meaningful **questions**, not to claims of a cure or clinical readiness:

1. **Pre-cancer tissue trajectories:** formulate falsifiable hypotheses about the microenvironment, cell competition and epithelial repair; compare alternative causal explanations.
2. **Evidence provenance and AI-assisted discovery:** build traceable citation and uncertainty workflows; measure retrieval coverage and wrong-source attribution with synthetic/public data.
3. **Translation to humans:** specify the domain, required cohort, confounders, baseline comparator and external validation strategy before claiming any prediction.
4. **Trust and generalization:** study patient-level leakage, distribution shift, calibration, reporting standards and reproducibility on artificial datasets.

For each contribution, describe what is already known, which hypothesis is new, the evidence trail, assumptions, falsification test, and limitations. Clinical data, real patient enrollment and translational work require separate institutional and ethical governance.

## Provenance and boundaries

The extracted investigation and browser report modules are byte-for-byte copies of the code already served in the public V4 JavaScript bundle. The research calculator module is copied from that same bundle with its commercial pricing calculation and export removed. The cases are extracted from the publicly generated developer HTML in each language. The article catalogue links to material already published on the site; it does not redistribute article PDFs, images, full third-party publications, or claim peer review. See `docs/provenance.json` and `docs/research-library.md`.

This toolkit intentionally excludes the Site build source and hosting configuration, commercial models, investor documents, internal team material, training corpora, unpublished methods and inventions, third-party IP and any patient data. These exclusions are about what is placed in this repository, not restrictions on the use of material that is separately licensed.

## Collaboration

See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/roadmap.md](docs/roadmap.md). The original code and documentation in this repository are available under the [MIT License](LICENSE), to the extent that the repository owner controls the relevant rights. Third-party citations and referenced publications, trademarks, other projects and proprietary research are not relicensed by this repository. The separate Python Causal Lab is already MIT licensed.

[BioCancer AI](https://www.biocancer.ai/) · [Dr. Adnan El Bakri](https://www.adnanelbakri.com/) · [ORCID](https://orcid.org/0000-0002-7176-7351)
