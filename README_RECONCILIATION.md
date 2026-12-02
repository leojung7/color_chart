# Color Chart — Honolulu / Honolulu B Reconciliation V3

## Run locally

This is a static ES-module application. Open it through an HTTP server (not `file://`) so JSON module imports work.

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Validation

Run from the project root with Node 22 or newer:

```bash
node scripts/audit-catalog.mjs
for f in tests/*.mjs; do node "$f"; done
find src -name '*.js' -print0 | xargs -0 -n1 node --check
```

## Reconciliation changes

- Rebuilt the master catalog to the 344 unique Honolulu / Honolulu B color markers: the official 320 master set plus 24 additional unique colors from the official specialty charts.
- Replaced the non-color `0` / Colorless Blender pseudo-record with the missing official color record. Code `120` is Black, as shown on the official sticker sheets. Colorless Blender is not counted among the 344 colors.
- Reconciled all 344 new codes, official names, old-code references and digital HEX approximations.
- Sampled HEX values from the uploaded official comparison-chart swatches. They are digital approximations, not calibrated physical ink values.
- Rebuilt memberships for the 15 official collection charts and added a searchable 344-color reference.
- Kept Oahu / Kaala source charts separate from Honolulu / Honolulu B.
- Added stable canonical IDs and unique legacy-ID migration. Ambiguous old codes are not guessed; the app leaves ambiguous keys unchanged rather than assigning them to the wrong marker.
- Retained the historical website 80 filter as a clearly labeled legacy filter; 73 of its 80 old entries map uniquely to the reconciled catalog.

## Legacy-state note

217 of the 344 old catalog records have a unique mapping to the new canonical catalog. The remaining 127 unmatched legacy records are preserved in `reconciliation/unmatched_legacy_records.csv`; unknown saved browser-storage keys are not deleted by the migration, but they cannot be attached to an official marker without a reliable mapping.

## Source and audit files

- `data/official-344-reference.json` — full 344-color code/name/old-code/HEX reference.
- `data/official-collections-reference.json` — code membership for each official chart.
- `reconciliation/official_344_master.csv` — complete master export.
- `reconciliation/collection_membership_audit.csv` — expected and actual counts.
- `reconciliation/hex_sampling_audit.csv` — HEX source chart for each marker.
- `reconciliation/legacy_id_migration_audit.csv` — mapped old IDs.
- `reconciliation/unmatched_legacy_records.csv` — old records that could not be mapped safely.
- `reconciliation/ambiguous_old_codes.csv` — duplicate old-code references requiring multi-result lookup.
- `RECONCILIATION_STATUS.md` — full reconciliation summary.
- `VALIDATION_REPORT.md` — automated test results and limitations.
