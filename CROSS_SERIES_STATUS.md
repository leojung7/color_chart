# Cross-Series Catalog Status — V4

## Catalog totals

| Series | Records | Status |
|---|---:|---|
| Honolulu / Honolulu B | 344 | Retained from V3 reconciliation |
| Oahu | 320 | Added from official Oahu 320 chart; OCR-assisted code transcription |
| Kaala | 1 cross-series row | Cranberry mapping only; not a full Kaala catalog |
| **Unified records** | **664** | Honolulu + Oahu records; Kaala is a series association on Cranberry, not an additional record |

## Cranberry — corrected

| Field | Value |
|---|---|
| New code | R214 |
| Name | Cranberry |
| Oahu old code | R872 |
| Kaala old code | R872 |
| HEX | #A9475A |
| Primary series record | Oahu |
| Series association | Oahu / Kaala |
| Oahu collection | Oahu 200 / Oahu 320 |

The new/old code, name, and color swatch are visible in the official index row supplied by the user and the Oahu chart.

## Oahu 320 extraction

- 200 records from the chart's base 200 section.
- 120 records from the chart's New 120 section.
- 320 unique new codes in total.
- 2 very pale swatches (V13 and V33) were manually read from their chart cells after the OCR pass skipped them.
- Each Oahu record retains the OCR text and chart-cell coordinates in `data/markers.json` and the Oahu reconciliation CSV.
- Old-code fields that were read automatically are flagged for review; a blank old code means the chart cell was not read confidently enough to store one.
- Descriptive names not present on the supplied Oahu comparison chart are not invented; the app uses provisional `Oahu <code>` labels for those entries.

## Collection memberships

| Collection | Expected | Actual |
|---|---:|---:|
| Oahu 320 | 320 | 320 |
| Oahu 200 | 200 | 200 |
| Oahu New 120 | 120 | 120 |
| Kaala cross-reference | 1 | 1 |

The Oahu chart shows the 320 set split into 200 base colors and 120 new colors. Specialty Oahu set memberships (40/60/80/100/120/160, skin, gray, pastel) are not yet represented as separate filters.

## Data limitations

1. V4 does not claim a full Kaala reconciliation. The official index lists Kaala charts and the official brand information describes 173 Kaala colors; only the Cranberry row is mapped here.
2. Oahu official descriptive names are not printed on the supplied Oahu comparison chart. The placeholder names are explicitly marked in `nameStatus`.
3. OCR-assisted old-code mappings should be reviewed against the source chart before production use. The new-code chart-cell transcription and sampled HEX values are separately documented.
4. HEX values are digital chart approximations, not physical ink measurements.
5. Browser-based visual regression testing was not available in this execution environment. Automated data, migration, search, and syntax tests are included.
