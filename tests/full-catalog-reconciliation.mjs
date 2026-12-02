import fs from 'node:fs';
import assert from 'node:assert/strict';
const markers=JSON.parse(fs.readFileSync(new URL('../data/markers.json',import.meta.url),'utf8'));
const sets=JSON.parse(fs.readFileSync(new URL('../data/sets.json',import.meta.url),'utf8'));
const honoluluRef=JSON.parse(fs.readFileSync(new URL('../data/official-344-reference.json',import.meta.url),'utf8'));
const collections=JSON.parse(fs.readFileSync(new URL('../data/official-collections-reference.json',import.meta.url),'utf8'));
const honolulu=markers.filter(m=>m.primarySeries==='Honolulu');
const oahu=markers.filter(m=>m.primarySeries==='Oahu');
assert.equal(markers.length,664);
assert.equal(honolulu.length,344);
assert.equal(oahu.length,320);
assert.equal(new Set(markers.map(m=>m.id)).size,664);
assert.equal(new Set(oahu.map(m=>m.code)).size,320);
assert.equal(honoluluRef.length,344);
assert.equal(new Set(honoluluRef.map(m=>m.code)).size,344);
for(const m of markers){assert.match(m.hex,/^#[0-9A-F]{6}$/);assert.ok(m.name);assert.ok(Array.isArray(m.series));assert.ok(m.series.includes(m.primarySeries));for(const sid of m.sets){assert.ok(sets.some(s=>s.id===sid),`unknown set ${sid}`);}}
for(const m of honolulu){const r=honoluluRef.find(x=>x.code===m.code);assert.ok(r);assert.equal(r.name,m.name);assert.equal(r.oldCode,m.old);assert.equal(r.hex,m.hex);}
assert.equal(oahu.filter(m=>m.sets.includes('OAHU200')).length,200);
assert.equal(oahu.filter(m=>m.sets.includes('OAHU120NEW')).length,120);
assert.equal(oahu.filter(m=>m.sets.includes('OAHU320')).length,320);
const cranberry=oahu.find(m=>m.code==='R214');
assert.ok(cranberry); assert.equal(cranberry.old,'R872'); assert.equal(cranberry.name,'Cranberry');
assert.deepEqual(cranberry.series,['Oahu','Kaala']);
assert.equal(collections.length,18);
assert.equal(collections.filter(c=>c.category!=='oahu').length,15);
for(const s of sets.filter(s=>s.official)){
  const n=s.id==='ALL'?markers.length:markers.filter(m=>m.sets.includes(s.id)).length;
  assert.equal(n,s.expectedCount,`${s.id}: ${n} != ${s.expectedCount}`);
}
console.log('PASS: 344 Honolulu + 320 Oahu records, stable IDs, official set counts, and verified Cranberry cross-series mapping.');
