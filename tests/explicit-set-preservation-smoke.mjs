globalThis.localStorage = {
  getItem: () => JSON.stringify({ selectedSets: ['168', 'MID48'], customMarkers: [], tray: [], palettes: [] }),
  setItem: () => {}
};
const { state } = await import('../src/data/state.js?explicit-set-preservation');
if (state.selectedSets.join(',') !== '168,MID48') throw new Error('Explicit saved collection selection was not preserved');
console.log('PASS: explicit saved collection selections are preserved.');
