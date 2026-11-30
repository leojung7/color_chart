# Color Chart Catalog Reconciliation Audit

## Scope
- Website source: uploaded `color_chart` ZIP, primarily `data/markers.json`, `data/sets.json`, and the active `src/` application.
- Official reference: uploaded Ohuhu Honolulu B 320 chart image and Ohuhu's Canadian Color Codes Index.
- This report separates a full structural audit of the website catalog from a **sample code comparison** transcribed from the first four rows of the official chart. It does not claim a full 344-code OCR reconciliation.

## Website catalog integrity
- Marker records: **344**
- Unique marker codes: **344**
- Duplicate marker codes: **0**
- Invalid HEX syntax: **0**
- Records missing required fields: **0**
- Unknown set IDs: **0**

### Set membership counts in the uploaded website data
- `320`: 320 records (metadata expected 320)
- `216`: 216 records (metadata expected 216)
- `168`: 168 records (metadata expected 168)
- `120`: 120 records (metadata expected 120)
- `104`: 104 records (metadata expected 104)
- `80`: 80 records (metadata expected 80)
- `48`: 48 records (metadata expected 48)
- `PASTEL48`: 48 records (metadata expected 48)
- `MID48`: 48 records (metadata expected 48)
- `SKIN36`: 36 records (metadata expected 36)

- Records not assigned to the `320` set: **24**
- Union of `320` + `PASTEL48` + `MID48`: **344** unique records (all website records: 344).
- The active app defaults to `selectedSets: ["320"]`. This hides **24** specialty-only records from the initial chart view. The project copy has been updated so the initial view includes `320`, `PASTEL48`, and `MID48`; older untouched `320` defaults are upgraded on load.

## Collection membership discrepancy: 216 / 168 / Mid-tone 48
The official chart visually nests the 168-color group and 48 Mid-tone group inside the 216-color group. In the website data, `216 - 168` does produce 48 records, but that 48-code difference does **not** match the current `MID48` assignment:
- Expected by the nested-set relationship (`216 - 168`): 48 codes.
- Shared with current `MID48`: 1 code (`G06`).
- Expected codes missing from current `MID48`: **47**.
- Codes currently assigned to `MID48` but outside `216 - 168`: **47**.

The exact two lists are in `mid48_membership_discrepancy.csv`. This is a confirmed internal set-membership inconsistency, but I have **not** overwritten it because the official chart's Mid-tone swatches use a different current code presentation and the full code-by-code mapping still needs verification.

## Official chart code comparison — sampled rows
The uploaded chart's first four rows contain 44 visible new-code labels. Of these:
- Exact website `code` matches: **15**
- Website `old` field matches: **5**
- Only appears in the website `copic` field (not a verified Ohuhu alias): **2**
- No match in website `code`, `old`, or `copic`: **26**

See `official_chart_sample_audit.csv` for each sampled chart code and the website record it currently resolves to. Examples of official chart labels not found as a website code or old code include `Y111`, `YR39`, `BV315`, `BG311`, `YG211`, `BGY02`, `YR515`, `BV514`, `G36`, `YG510`, `BGY18`, `E415`, `BG212`, `G310`, `R213`, `BGY25`, and `WG10`.

## Important interpretation
The website's `copic` field is treated as a Copic-equivalent value, **not** as an Ohuhu new/old code alias. A coincidence such as an official chart code appearing in that field is not proof that the marker itself has that Ohuhu code. The current chart page says its search supports both old and new Honolulu-family codes and that downloadable charts show the larger new code and smaller old code.

## What is not yet certified
- All 344 official chart codes and old-code pairs have not been exhaustively transcribed and reconciled from the image.
- The English descriptive names are not printed on the supplied chart image, so they cannot be verified from that image alone.
- HEX values are syntactically valid, but visual accuracy against physical marker swatches is not established by this comparison.

## Safe next correction
Do not silently overwrite marker names, old codes, Copic equivalents, or HEX values based on uncertain OCR. Obtain a machine-readable official chart/export or higher-resolution original chart and finish the full row-by-row reconciliation before replacing the master data.
