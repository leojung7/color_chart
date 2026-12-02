# Honolulu / Honolulu B Complete Catalog Reconciliation — V3

Date: 2026-12-02

## Result

The uploaded outer ZIP contained five nested ZIP archives and 93 files. The archives included Honolulu A4 and US Letter sticker charts, official comparison images, and separate Oahu / Kaala materials. Oahu and Kaala were kept out of the Honolulu catalog.

The reconciled Honolulu / Honolulu B catalog contains **344 unique color markers**: the official 320-color master set plus 24 additional unique colors identified across the official specialty charts. The code `120` is Black. Colorless Blender is not counted as one of the 344 color markers.

## Reconciled fields

- 344 unique official new marker codes
- 344 official color names
- 344 old-code references
- 344 HEX values sampled as digital approximations from Ohuhu's official comparison-chart swatches
- 15 official collection memberships reconciled from the uploaded A4 sticker sheets and comparison charts
- Stable canonical marker IDs, with 217 uniquely mapped legacy IDs

## Official collection validation

| Collection | Expected | Reconciled | Status |
|---|---:|---:|---|
| All 344 Official Honolulu Colors | 344 | 344 | PASS |
| Honolulu 320 Basic | 320 | 320 | PASS |
| Honolulu 216 | 216 | 216 | PASS |
| Honolulu 168 | 168 | 168 | PASS |
| Honolulu 120 | 120 | 120 | PASS |
| Honolulu 104 | 104 | 104 | PASS |
| Honolulu 72 | 72 | 72 | PASS |
| Honolulu 48 Basic | 48 | 48 | PASS |
| Honolulu 24 Basic | 24 | 24 | PASS |
| Honolulu 96 Pastel | 96 | 96 | PASS |
| Honolulu 48 Pastel — Sweetness | 48 | 48 | PASS |
| Honolulu New 48 Pastel — Blossoming | 48 | 48 | PASS |
| Honolulu 48 Mid-tone | 48 | 48 | PASS |
| Honolulu 24 Skin Tone | 24 | 24 | PASS |
| Honolulu 36 Skin Tone | 36 | 36 | PASS |
| Honolulu 36 Gray Tone | 36 | 36 | PASS |
| Legacy 80 Filter (73 of 80 records mapped) | 73 | 73 | PASS |

The historical website 80 filter is not listed on the current official Ohuhu index. It is retained as a legacy filter with 73 of its 80 original entries mapped uniquely. The remaining legacy rows are listed in the unmatched-record report.

## HEX provenance

HEX values were sampled from the interior of the digital swatch rectangles in the official comparison images. They are **digital chart approximations**, not calibrated physical ink measurements. Display, image compression, paper, print and marker application can change the perceived color.

## Legacy-state preservation

- 217 of the 344 previous catalog records have unique mappings to canonical marker IDs.
- The other 127 old records are listed in `reconciliation/unmatched_legacy_records.csv`.
- Existing saved browser-storage keys that cannot be mapped are preserved unchanged; the migration does not delete them or guess a target marker.
- A duplicate old-code transcription was caught by visual spot-check: BV15 is `V340` (not `V450`); BV115 remains `V450`. The corrected crosswalk has no duplicate old codes.
- Copic equivalents are third-party reference values and remain unverified.

## Validation

- 344 unique marker codes and stable IDs
- All 344 names and old-code fields populated
- All 344 HEX values are valid six-digit HEX approximations
- All 15 official collection memberships match their published counts and reconciled code lists
- No duplicate canonical IDs, codes, or legacy IDs
- Application module syntax and automated state/catalog tests passed
- A headless browser visual test could not be completed because the browser runtime blocked loopback navigation; this is recorded as an environment limitation, not a passing visual test
