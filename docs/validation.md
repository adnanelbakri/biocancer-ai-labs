# Validation record · V4 extraction

Validated locally on 30 December 2026 using Node 24.24.0 and the public V4 generated HTML/JavaScript snapshot.

- Eight automated tests pass, covering the 396 supported combinations (four cases × nine group-A mixtures × eleven target mixtures), the 12 localized default reports, exact V4 reference values, synthetic posterior and scoring invariants, the three auxiliary research models, the 39 resource links, and deterministic JSON reproduction.
- The exact V4 investigation and PDF modules match the source modules embedded in the publicly deployed JavaScript. The purely commercial quote function was removed from the research calculator extraction.
- The report writer was exercised independently against a local Canvas-compatible implementation: a five-page A4 PDF was generated in each of EN, FR and AR, and the embedded JSON matched the corresponding generated report byte-for-byte. The Arabic render required registering an Arabic-capable font. Rendering quality depends on the system fonts and browser; review Arabic PDF layout and mixed-script text on target platforms. The new browser wrapper itself did not receive an end-to-end live-browser check in the available environment; its JavaScript syntax is valid. The original deployed website's sandbox has already demonstrated its local report path. Contributors can independently test the wrapper using the documented local HTTP procedure.
- The proposed GitHub Actions matrix is Node 20 and Node 24. Only Node 24 was tested locally at this stage; remote jobs can run after publication.

These are software/reproducibility checks for a synthetic example. They are not medical, analytical, or clinical validation.
