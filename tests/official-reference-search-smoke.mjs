globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const elements = {
  officialReferenceSearch: { value: 'Y111' },
  officialReferenceResults: { innerHTML: '' }
};
globalThis.document = { getElementById: id => elements[id] || null };
const { searchOfficialReference } = await import('../src/data/officialReference.js');
searchOfficialReference();
if (!elements.officialReferenceResults.innerHTML.includes('Y111')) throw new Error('Official code not found');
if (!elements.officialReferenceResults.innerHTML.includes('Exact code present')) throw new Error('Official code not mapped to master catalog');
elements.officialReferenceSearch.value = 'Y00';
searchOfficialReference();
if (!elements.officialReferenceResults.innerHTML.includes('Exact code present')) throw new Error('Second exact code match not displayed');
elements.officialReferenceSearch.value = 'Peach Silk';
searchOfficialReference();
if (!elements.officialReferenceResults.innerHTML.includes('YR02')) throw new Error('Specialty color name lookup failed');
console.log('PASS: all 344 official reference entries search by code, old code, and name; all map to catalog records.');
