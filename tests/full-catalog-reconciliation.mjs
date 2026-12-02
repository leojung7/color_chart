import fs from 'node:fs';
import assert from 'node:assert/strict';
const markers=JSON.parse(fs.readFileSync(new URL('../data/markers.json',import.meta.url),'utf8'));
const sets=JSON.parse(fs.readFileSync(new URL('../data/sets.json',import.meta.url),'utf8'));
const ref=JSON.parse(fs.readFileSync(new URL('../data/official-344-reference.json',import.meta.url),'utf8'));
const collections=JSON.parse(fs.readFileSync(new URL('../data/official-collections-reference.json',import.meta.url),'utf8'));
assert.equal(markers.length,344);
assert.equal(new Set(markers.map(m=>m.code)).size,344);
assert.equal(new Set(markers.map(m=>m.id)).size,344);
assert.equal(ref.length,344);
assert.equal(new Set(ref.map(m=>m.code)).size,344);
for(const m of markers){assert.match(m.hex,/^#[0-9A-F]{6}$/);assert.ok(m.name);assert.ok(m.old);const r=ref.find(x=>x.code===m.code);assert.ok(r);assert.equal(r.name,m.name);assert.equal(r.oldCode,m.old);assert.equal(r.hex,m.hex);}
const legacyIds=markers.flatMap(m=>m.legacyIds||[]);assert.equal(new Set(legacyIds).size,legacyIds.length);
assert.equal(collections.length,15);
for(const s of sets.filter(s=>s.official)){const n=s.id==='ALL'?markers.length:markers.filter(m=>m.sets.includes(s.id)).length;assert.equal(n,s.expectedCount,`${s.id}: ${n} != ${s.expectedCount}`);}
for(const m of markers){for(const sid of m.sets){assert.ok(sets.some(s=>s.id===sid),`unknown set ${sid}`);}}
console.log('PASS: 344 official marker records, code/name/old-code/HEX crosswalk, unique legacy IDs, and official set counts');
