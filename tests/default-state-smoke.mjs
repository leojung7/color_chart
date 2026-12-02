globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const { state } = await import('../src/data/state.js?default-state-smoke');
if (state.selectedSets.length !== 1 || state.selectedSets[0] !== 'ALL') {
  throw new Error('New installations should start with All 664 Catalog Records selected');
}
console.log('PASS: new installations default to All 664 Catalog Records.');
