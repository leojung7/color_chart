# Validation Report — V4

## Automated checks

- 664 master records: PASS (344 Honolulu + 320 Oahu)
- Stable internal IDs unique: PASS
- Oahu new codes unique: PASS (320)
- Oahu 200 membership: PASS (200)
- Oahu New 120 membership: PASS (120)
- Oahu 320 membership: PASS (320)
- Cranberry R214 / old R872 / name / Kaala cross-series mapping: PASS
- HEX syntax validation: PASS
- Honolulu 344 code/name/old-code/HEX cross-reference retained: PASS
- Existing state migration smoke test: PASS
- Favorites, tray, and palette references migrated to stable IDs: PASS
- Cross-series reference search by new code, old code, name, and series: PASS
- JavaScript syntax checks: PASS

## Test command

```bash
for f in tests/*.mjs; do node --experimental-default-type=module "$f"; done
find src js -name '*.js' -print0 | xargs -0 -n1 node --check
```

## Limitations

- Oahu descriptive names are provisional code labels when the supplied chart does not print a name.
- OCR-assisted Oahu old-code mappings are flagged for review.
- Kaala is not fully reconciled; only the directly verified Cranberry row is included.
- Oahu specialty collection memberships are not yet added as individual filters.
- No browser-based visual regression run was completed; please test desktop and mobile before deployment.
