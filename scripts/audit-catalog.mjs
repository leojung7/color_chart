import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8'));
const markers=read('data/markers.json');
const official=read('data/official-344-reference.json');
const official320=read('data/official-320-reference.json');
const sets=read('data/sets.json');
const collections=read('data/official-collections-reference.json');
const codes=new Set(),ids=new Set(),duplicates=[],duplicateIds=[],invalidHex=[],missingRequired=[];
const legacyIdOwners=new Map(),aliasOwners=new Map(),oldCodeOwners=new Map();
for(const m of markers){
 const code=String(m.code||'').trim().toUpperCase(),id=String(m.id||'').trim();
 if(!code||!m.name||!m.fam||!Array.isArray(m.sets))missingRequired.push(m.code||'(missing)');
 if(codes.has(code))duplicates.push(code); codes.add(code);
 if(!id||ids.has(id))duplicateIds.push(id||'(missing)'); ids.add(id);
 if(!/^#[0-9A-F]{6}$/i.test(m.hex||''))invalidHex.push(code);
  for(const legacyId of (m.legacyIds||[])){const arr=legacyIdOwners.get(legacyId)||[];arr.push(code);legacyIdOwners.set(legacyId,arr);}
  for(const alias of (m.aliases||[])){const key=String(alias).toUpperCase();const arr=aliasOwners.get(key)||[];arr.push(code);aliasOwners.set(key,arr);}
  const old=String(m.old||'').toUpperCase();if(old){const arr=oldCodeOwners.get(old)||[];arr.push(code);oldCodeOwners.set(old,arr);}
}
const officialMissing=official.filter(x=>!codes.has(x.code.toUpperCase())).map(x=>x.code);
const officialUnexpected=[...codes].filter(c=>!official.some(x=>x.code.toUpperCase()===c));
const setCounts={};
for(const s of sets)setCounts[s.id]=s.id==='ALL'?markers.length:markers.filter(m=>m.sets.includes(s.id)).length;
const collectionMismatches=[];
const duplicateLegacyIds=[...legacyIdOwners.entries()].filter(([,v])=>v.length>1).map(([k,v])=>({legacyId:k,codes:v}));
const duplicateAliases=[...aliasOwners.entries()].filter(([,v])=>v.length>1).map(([k,v])=>({alias:k,codes:v}));
const ambiguousOldCodes=[...oldCodeOwners.entries()].filter(([,v])=>v.length>1).map(([k,v])=>({oldCode:k,codes:v}));
const legacyIdsMapped=[...legacyIdOwners.keys()].length;
const legacyRecordsUnmapped=344-legacyIdsMapped;
for(const c of collections){
 const actual=markers.filter(m=>m.sets.includes(c.setId)).map(m=>m.code).sort();
 const expected=[...c.codes].sort();
 if(actual.length!==c.codeCount||JSON.stringify(actual)!==JSON.stringify(expected))collectionMismatches.push({setId:c.setId,actualCount:actual.length,expectedCount:c.codeCount});
}
const checks={
 websiteRecordCount344:markers.length===344,
 officialReference344:official.length===344,
 official320Reference320:official320.length===320,
 all344CodesMapped:officialMissing.length===0&&officialUnexpected.length===0,
 officialCollectionCount15:collections.length===15,
 collectionMembershipsMatch:collectionMismatches.length===0,
 uniqueCodes:duplicates.length===0,
 uniqueStableIds:duplicateIds.length===0,
 uniqueLegacyIds:duplicateLegacyIds.length===0,
 uniqueAliases:duplicateAliases.length===0,
 validHexSyntax:invalidHex.length===0,
 requiredFields:missingRequired.length===0,
 allColorsViewConfigured:sets.some(s=>s.id==='ALL'&&s.expectedCount===markers.length)
};
const report={generatedAt:new Date().toISOString(),websiteRecordCount:markers.length,official344ReferenceCount:official.length,official320ReferenceCount:official320.length,officialCodesNotInWebsite:officialMissing.length,websiteCodesOutsideOfficial320:[...codes].filter(c=>!official320.some(x=>x.code.toUpperCase()===c)).length,officialCollectionReferenceCount:collections.length,collectionMismatches,legacyIdsMapped,legacyRecordsUnmapped,duplicateLegacyIds,duplicateAliases,ambiguousOldCodes,duplicateCodes:duplicates,duplicateIds,invalidHex,missingRequired,setCounts,checks,limitations:['HEX values are approximations sampled from official digital comparison charts, not calibrated physical ink measurements.','Copic equivalents remain third-party reference values and are not certified by Ohuhu.','The legacy 80 filter is not listed on the current official index; only uniquely mapped legacy records are included.']};
fs.writeFileSync(path.join(root,'reconciliation/catalog-audit.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(Object.values(checks).some(v=>v===false))process.exitCode=1;
