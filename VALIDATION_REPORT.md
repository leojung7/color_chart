# Validation Report — Color Chart Reconciliation V3

Date: 2026-12-02

## Catalog audit

`node scripts/audit-catalog.mjs` completed successfully.

- Master marker records: 344
- Unique new codes: 344
- Official reference records: 344
- Official 320 base records: 320
- Additional specialty-only records: 24
- Official codes missing from website catalog: 0
- Duplicate new codes: 0
- Duplicate stable IDs: 0
- Duplicate legacy IDs: 0
- Duplicate aliases: 0
- Duplicate old-code values: 0
- Invalid HEX strings: 0
- Missing required fields: 0
- Official collection references: 15
- Official collection membership mismatches: 0

## Collection counts

| Collection | Count | Result |
|---|---:|---|
| All official colors | 344 | PASS |
| Honolulu 24 Basic | 24 | PASS |
| Honolulu 48 Basic | 48 | PASS |
| Honolulu 72 Basic | 72 | PASS |
| Honolulu 104 | 104 | PASS |
| Honolulu 120 | 120 | PASS |
| Honolulu 168 | 168 | PASS |
| Honolulu 216 | 216 | PASS |
| Honolulu 320 | 320 | PASS |
| Pastel 48 Sweetness | 48 | PASS |
| New Pastel 48 Blossoming | 48 | PASS |
| Pastel 96 | 96 | PASS |
| Mid-tone 48 | 48 | PASS |
| Skin Tone 24 | 24 | PASS |
| Skin Tone 36 | 36 | PASS |
| Gray Tone 36 | 36 | PASS |
| Legacy 80 filter | 73 uniquely mapped | LEGACY / PARTIAL |

## Automated tests

All five smoke tests passed:

1. `tests/default-state-smoke.mjs`
2. `tests/explicit-set-preservation-smoke.mjs`
3. `tests/full-catalog-reconciliation.mjs`
4. `tests/official-reference-search-smoke.mjs`
5. `tests/state-migration-smoke.mjs`

All JavaScript modules under `src/` passed `node --check` syntax validation.

## HTTP serving check

A local static HTTP server returned `200 OK` for `index.html`. Fetching `data/markers.json` over HTTP returned 344 records and 344 unique codes.

## Browser visual test

A headless Chromium visual test was attempted, but the execution environment returned `ERR_BLOCKED_BY_ADMINISTRATOR` for both loopback HTTP and local-file navigation. Therefore, a full browser visual regression test is **not claimed as passed**. The app should still receive a visual check in the user's normal browser before deployment.

## Data-quality notes

- HEX values are sampled digital approximations from Ohuhu's official comparison images. They are not physical ink measurements.
- One old-code transcription was corrected after visual inspection: `BV15` uses old code `V340`; `BV115` uses `V450`.
- 217 previous marker records have unique mappings to canonical IDs. 127 previous records could not be mapped reliably and are preserved in `reconciliation/unmatched_legacy_records.csv`; the app does not delete unknown saved browser-storage keys or guess a marker.
- The old website's 80 filter is not listed on the current official index. 73 of its 80 records map uniquely; it is retained as a clearly labeled legacy filter.
- Copic equivalents remain third-party, unverified reference data.
- Oahu / Kaala charts were kept separate from the Honolulu catalog.
