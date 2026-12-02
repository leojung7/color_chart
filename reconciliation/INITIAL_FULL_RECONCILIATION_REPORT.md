# Complete Reconciliation — Ohuhu Honolulu / Honolulu B

Audit date: 2026-11-29

## Sources used

1. Ohuhu Canada Color Codes Index: https://ca.ohuhu.com/pages/color-codes-index
2. Official Honolulu 320 new-color PDF, four pages, linked from Ohuhu's index. The 320 new codes, printed names and old-code references were transcribed page-by-page from the official PDF rendered pages; transcription is flagged for visual spot-check.
3. User-provided website project ZIP: `color_chart(1).zip`.
4. User-provided 344-color overview image.

Official reference PDF: https://cdn.shopify.com/s/files/1/0555/4212/0735/files/Honolulu_320_new_color_V2.pdf?v=1770875296

## Executive result

- Official Honolulu 320 new-code reference: **320 unique codes**.
- Website catalog records: **344**.
- Website exact `code` matches to official 320 new codes: **112 / 320**.
- Official 320 new codes missing as exact website `code` records: **208**.
- Website codes not present in official 320 new-code list: **232**.
- Current website fields that happen to match an official new code: `code` 112; `old` 23; `copic` 41. The `old` and `copic` fields are NOT accepted as a new-code mapping without an official conversion record.

**Conclusion:** the website catalog is not reconciled to Ohuhu's current 320 new-code list. The mismatch is much larger than the earlier 44-code sample suggested. The earlier sample-based report should be superseded by this full 320-code comparison.

## Website internal integrity

- Unique website codes: 344 / 344.
- Duplicate website codes: 0.
- Invalid HEX syntax: 0.
- Records missing code/name/hex/family: 0.
- Existing set memberships have the following record counts: {'320': 320, '216': 216, '168': 168, '120': 120, '80': 80, '48': 48, 'PASTEL48': 48, 'SKIN36': 36, 'MID48': 48, '104': 104}.
- The current set definitions include `80` and one generic `PASTEL48`, but the official product guidance describes 24 → 48 → 72 → 120 → 168; 120 + 48 Pastel Sweetness = 168; 168 + 48 Mid-tone = 216; 216 + 104 = 320. It also describes 48 Pastel Sweetness + 48 Pastel Blossoming = 96 pastel colors, and separate 36 Gray Tone and 36 Skin Tone sets.

## Full 320 code reconciliation

See `official_320_code_reconciliation.csv` for all 320 official new codes and whether the website has an exact `code` record.

See `website_codes_not_in_official_320.csv` for every website record whose `code` is not in the official 320 new-code reference. These records are not automatically errors: some may be old-code records or specialty-only markers. They require official conversion/set references before deletion or reassignment.

## Official names and old-code comparison

The file `official_320_full_field_reconciliation.csv` contains the 320 official new codes, their displayed names and old-code references transcribed from the four official PDF pages, plus the website record for each exact new-code match. Among the 112 exact-code matches, **64 names match and 48 names differ**; **39 old-code fields match and 73 differ**. The 48/73 discrepancy rows are in `matched_record_name_old_mismatches.csv`. Because the official PDF pages were visually transcribed rather than machine-extracted, treat these fields as a reviewable crosswalk and visually spot-check before migration.

## What is verified and what is not

### Verified
- Official 320 new-code list, transcribed across all four pages of Ohuhu's official 320 new-color PDF.
- Exact membership comparison between those 320 codes and the website's `code` field.
- Internal website duplicate-code and HEX-format checks.
- Official set inclusion rules from Ohuhu's product guidance.

### Not yet safely changeable from the available source files
- New-to-old code conversion for all 320 records. The official PDF has old codes, but this package's code-to-old mapping requires a full row-level extraction and validation; the website's `old` field cannot be presumed correct.
- All 320 descriptive names against the PDF. Names are present in the official PDF, but this run's structured comparison is code-based; no name field has been silently overwritten.
- HEX values against physical ink. The chart swatches are not calibrated colorimetric references. Website HEX values can only be labeled approximations unless matched to calibrated physical swatches.
- Complete membership for every nested/specialty set (24/48/72/120/168/216/320, 104, Mid-tone, both pastel sets, skin-tone and gray-tone). Individual official set charts need row-level extraction before applying membership.

## Why no automatic catalog rewrite was performed

A blind rewrite would risk attaching an official code/name to the wrong existing HEX, favorites, swatch status, palettes, ink tracking and custom marker references. The current catalog's `code` values are used as persistent keys in saved state. Replacing them without a verified crosswalk would orphan user data. This audit therefore preserves the original marker records and provides a migration template.

## Required next migration steps

1. Extract all 320 official rows (new code, old code, name) from the official 320 PDF into a structured crosswalk and validate counts/uniqueness.
2. Extract all official specialty-set rows and exact memberships.
3. Map existing records to official records using official old/new conversion evidence, not Copic equivalence or similar color appearance.
4. Build stable internal marker IDs so code updates do not break saved favorites/palettes/ink states.
5. Assign HEX candidates only after comparing swatch image pixels and clearly mark them as digital approximations; do not claim physical color accuracy.
6. Run automated tests for every set count, all search aliases, all favorites/palette references, and production build before deployment.

## Deliverables

- `official_320_code_reconciliation.csv`
- `official_320_full_field_reconciliation.csv`
- `matched_record_name_old_mismatches.csv`
- `website_codes_not_in_official_320.csv`
- `website_set_integrity.csv`
- `official_collection_relationships.csv`
- `official_320_migration_template.csv`

## Additional official-field comparison

A row-level crosswalk was also transcribed from the four pages of the official 320 PDF, including new code, printed color name, and old code. See `official_320_full_field_reconciliation.csv`.

- Exact website code matches: 112 / 320.
- Among exact-code matches, website names matching the printed official name: 64; mismatching: 48.
- Among exact-code matches, website old-code values matching the printed official old code: 39; mismatching: 73.
- HEX values remain unverified against calibrated physical samples.

The name and old-code fields were transcribed visually from the official PDF rendered pages, not downloaded as machine-readable text. Treat any row flagged `MANUAL_TRANSCRIPTION_FROM_OFFICIAL_PDF` as needing a final visual spot-check before production migration.
