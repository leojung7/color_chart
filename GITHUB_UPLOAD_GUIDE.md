# Upload V4 to GitHub

1. Download and extract `color_chart_reconciled_v4.zip`.
2. Open your existing `color_chart` GitHub repository.
3. Back up the current repository state before replacing files.
4. Upload the **contents** of the extracted `color_chart_reconciled_v4` folder to the repository root (do not create an extra nested `color_chart_reconciled_v4/color_chart_reconciled_v4` folder).
5. Review the GitHub change list. It should include the updated `data/markers.json`, `data/sets.json`, `src/` modules, tests, and reconciliation reports.
6. Commit the changes.
7. After deployment, test searching `R214`, `R872`, and `Cranberry`. The result should show `R214 — Cranberry`, series `Oahu / Kaala`, and old code `R872`.

## Before deployment

Run the tests from the project root with Node 22 or newer:

```bash
for f in tests/*.mjs; do node --experimental-default-type=module "$f"; done
find src js -name '*.js' -print0 | xargs -0 -n1 node --check
node scripts/audit-catalog.mjs
```

V4 includes 344 Honolulu / Honolulu B records and 320 Oahu records. It does **not** yet contain the complete 173-color Kaala catalog; only the verified Cranberry cross-series mapping is included. Oahu names not printed on the supplied chart remain clearly labeled provisional code names, and OCR-transcribed old-code mappings should be checked against the chart before relying on every one.
