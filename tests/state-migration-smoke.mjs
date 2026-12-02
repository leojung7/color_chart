// Browser-state migration smoke test. Run with:
// node --experimental-default-type=module tests/state-migration-smoke.mjs
const markers = JSON.parse((await import('node:fs')).readFileSync(new URL('../data/markers.json', import.meta.url), 'utf8'));
const mappedLegacy = markers.find(m => m.legacyIds?.length);
if (!mappedLegacy) throw new Error('No legacy IDs available for migration test');
const legacyId = mappedLegacy.legacyIds[0];
const legacy = {
  selectedSets: ['320'],
  swatched: { R014: true, [legacyId]: 'legacy-id-value' },
  favorites: { R015: true },
  ink: { R016: 25 },
  usage: { R014: 3 },
  tray: ['R014', 'R015'],
  customMarkers: [],
  palettes: [{ name: 'Legacy palette', codes: ['R014', 'R015'] }]
};
globalThis.localStorage = {
  getItem: () => JSON.stringify(legacy),
  setItem: () => {}
};
const stateModule = await import('../src/data/state.js?state-migration-smoke');
const { state, resolveMarker, markerKey } = stateModule;
const r014 = resolveMarker('R014');
const r015 = resolveMarker('R015');
const r016 = resolveMarker('R016');
if (!r014 || !r015 || !r016) throw new Error('Legacy marker codes did not resolve');
if (state.swatched[markerKey(r014)] !== true) throw new Error('Swatched state was not migrated');
if (state.swatched[markerKey(mappedLegacy)] !== 'legacy-id-value') throw new Error('Legacy internal ID was not migrated');
if (resolveMarker('V450')?.code !== 'BV115') throw new Error('Official old code V450 should resolve to BV115');
if (resolveMarker('V340')?.code !== 'BV15') throw new Error('Corrected official old code V340 should resolve to BV15');
if (state.favorites[markerKey(r015)] !== true) throw new Error('Favorite state was not migrated');
if (state.ink[markerKey(r016)] !== 25) throw new Error('Ink state was not migrated');
if (state.usage[markerKey(r014)] !== 3) throw new Error('Usage state was not migrated');
if (state.selectedSets.join(',') !== 'ALL') throw new Error('Legacy default 320-only filter was not upgraded to All Catalog Records');
if (state.tray.join(',') !== `${markerKey(r014)},${markerKey(r015)}`) throw new Error('Tray references were not migrated to stable marker IDs');
if (state.palettes[0].codes.join(',') !== `${markerKey(r014)},${markerKey(r015)}`) throw new Error('Saved palette references were not migrated to stable marker IDs');
console.log('PASS: legacy swatches, favorites, ink, usage, tray, palettes and uniquely mapped legacy IDs survive migration using stable IDs.');
