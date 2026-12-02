# Ohuhu Marker Studio — Cross-Series Catalog V4

## Run locally

This is a static ES-module application. Open it through an HTTP server (not `file://`) so JSON module imports work.

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## What V4 includes

- 344 Honolulu / Honolulu B records retained from the prior reconciled catalog.
- 320 Oahu records added from the official Oahu 320 A4 comparison chart: 200 base colors + 120 new colors.
- Stable marker IDs so a code shared by more than one series cannot collide in favorites, palettes, tray operations, ink tracking, or swatch state.
- Unified search across new code, old code, color name, series, and series-specific old-code aliases.
- Oahu collection filters for Oahu 320, Oahu 200, and Oahu New 120.
- Cranberry cross-series lookup: new code R214; Oahu old code R872; Kaala old code R872. This exact row is directly supported by the official-index screenshot supplied in the conversation.
- Existing favorites, palettes, swatches, ink tracking, organizer, wheel, photo matcher, and tray data are migrated to stable IDs while preserving the existing local-storage key.

## Important data-quality qualifications

- The 320 Oahu new codes and digital swatches were transcribed from the official Oahu 320 comparison chart. OCR-assisted transcription was used; the source text and chart position are retained in each record and in `reconciliation/oahu_320_ocr_reconciliation.csv`. Old-code readings are marked `ocr-transcribed-review-recommended` unless directly visually checked. Review this CSV against the supplied official chart before relying on every old-code mapping.
- The supplied Oahu comparison chart does not print descriptive color names. Except for directly supported names such as Cranberry and Black, Oahu entries use provisional labels like `Oahu R214`; these are not represented as official color names. The official index lookup may supply names not printed on the downloadable chart.
- HEX values are median samples from the official digital comparison chart. They are screen approximations, not physically calibrated ink measurements.
- Kaala is **not** fully reconciled in V4. Only the Cranberry cross-series mapping is included because that row was directly visible in the user's official index screenshot. The remaining Kaala catalog requires a separate code-by-code reconciliation against Kaala charts.
- The Oahu 200 / New 120 split is read from the official Oahu 320 chart's two labeled sections. Smaller Oahu specialty-set memberships are not yet integrated.
- The 344 Honolulu source catalog and its 15 collection charts remain as in V3; the Oahu additions do not alter Honolulu collection membership.

## Validation

Run from the project root with Node 22 or newer:

```bash
for f in tests/*.mjs; do node --experimental-default-type=module "$f"; done
find src js -name '*.js' -print0 | xargs -0 -n1 node --check
```

## Audit files

- `data/markers.json` — unified 664-record master catalog.
- `data/sets.json` — Honolulu and Oahu collection definitions.
- `data/series-reference.json` — scope and provenance by series.
- `data/official-344-reference.json` — Honolulu official reference retained from V3.
- `data/official-collections-reference.json` — Honolulu memberships plus Oahu 320 / 200 / New 120 memberships.
- `reconciliation/combined_664_master.csv` — combined master export.
- `reconciliation/oahu_320_ocr_reconciliation.csv` — Oahu code, old-code, HEX, source, and OCR text audit.
- `reconciliation/series_collection_membership_audit.csv` — collection count checks.
- `CROSS_SERIES_STATUS.md` — detailed V4 status and limitations.
- `VALIDATION_REPORT.md` — automated validation results.
