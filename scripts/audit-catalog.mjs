import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8'));
const markers=read('data/markers.json');
const honoluluRef=read('data/official-344-reference.json');
const honolulu320=read('data/official-320-reference.json');
const sets=read('data/sets.json');
const collections=read('data/official-collections-reference.json');
const ids=new Set(),duplicateIds=[],seriesCodes=new Map(),duplicateSeriesCodes=[],invalidHex=[],missingRequired=[];
const legacyIdOwners=new Map(),aliasOwners=new Map(),oldCodeOwners=new Map();
for(const m of markers){
 const code=String(m.code||'').trim().toUpperCase(),id=String(m.id||'').trim();
 const series=m.primarySeries||m.series?.[0]||'Unknown';
 if(!code||!m.name||!m.fam||!Array.isArray(m.sets)||!id)missingRequired.push(m.code||'(missing)');
 if(ids.has(id))duplicateIds.push(id); ids.add(id);
 const identity=`${series}:${code}`;
 if(seriesCodes.has(identity))duplicateSeriesCodes.push(identity); seriesCodes.set(identity,true);
 if(!/^#[0-9A-F]{6}$/i.test(m.hex||''))invalidHex.push(`${series}:${code}`);
 for(const legacyId of (m.legacyIds||[])){const arr=legacyIdOwners.get(legacyId)||[];arr.push(identity);legacyIdOwners.set(legacyId,arr);}
 for(const alias of (m.aliases||[])){const key=String(alias).toUpperCase();const arr=aliasOwners.get(key)||[];arr.push(identity);aliasOwners.set(key,arr);}
 const old=String(m.old||'').toUpperCase();if(old){const arr=oldCodeOwners.get(old)||[];arr.push(identity);oldCodeOwners.set(old,arr);}
}
const honolulu=markers.filter(m=>(m.primarySeries||'')==='Honolulu');
const oahu=markers.filter(m=>(m.primarySeries||'')==='Oahu');
const officialMissing=honoluluRef.filter(x=>!honolulu.some(m=>m.code.toUpperCase()===x.code.toUpperCase())).map(x=>x.code);
const officialUnexpected=honolulu.filter(m=>!honoluluRef.some(x=>x.code.toUpperCase()===m.code.toUpperCase())).map(m=>m.code);
const setCounts={};
for(const s of sets)setCounts[s.id]=s.id==='ALL'?markers.length:markers.filter(m=>m.sets.includes(s.id)).length;
const collectionMismatches=[];
for(const c of collections){
 const actual=markers.filter(m=>m.sets.includes(c.setId)).map(m=>m.code).sort();
 const expected=[...c.codes].sort();
 if(actual.length!==c.codeCount||JSON.stringify(actual)!==JSON.stringify(expected))collectionMismatches.push({setId:c.setId,actualCount:actual.length,expectedCount:c.codeCount});
}
const duplicateLegacyIds=[...legacyIdOwners.entries()].filter(([,v])=>v.length>1).map(([k,v])=>({legacyId:k,records:v}));
const duplicateAliases=[...aliasOwners.entries()].filter(([,v])=>v.length>1).map(([k,v])=>({alias:k,records:v}));
const ambiguousOldCodes=[...oldCodeOwners.entries()].filter(([,v])=>v.length>1).map(([k,v])=>({oldCode:k,records:v}));
const legacyIdsMapped=[...legacyIdOwners.keys()].length;
const checks={
 unifiedRecordCount664:markers.length===664,
 honolulu344:honolulu.length===344,
 oahu320:oahu.length===320,
 allHonoluluReferenceCodesMapped:officialMissing.length===0&&officialUnexpected.length===0,
 officialHonolulu320Reference:honolulu320.length===320,
 officialCollectionReferenceCount18:collections.length===18,
 collectionMembershipsMatch:collectionMismatches.length===0,
 uniqueStableIds:duplicateIds.length===0,
 uniqueCodesWithinSeries:duplicateSeriesCodes.length===0,
 validHexSyntax:invalidHex.length===0,
 requiredFields:missingRequired.length===0,
 allColorsViewConfigured:sets.some(s=>s.id==='ALL'&&s.expectedCount===markers.length),
 oahu200Count:setCounts.OAHU200===200,
 oahuNew120Count:setCounts.OAHU120NEW===120,
 oahu320Count:setCounts.OAHU320===320,
 cranberryCrossSeries:markers.some(m=>m.code==='R214'&&m.name==='Cranberry'&&m.old==='R872'&&(m.series||[]).includes('Kaala'))
};
const report={generatedAt:new Date().toISOString(),websiteRecordCount:markers.length,honoluluRecordCount:honolulu.length,oahuRecordCount:oahu.length,officialHonolulu344ReferenceCount:honoluluRef.length,officialHonolulu320ReferenceCount:honolulu320.length,officialHonoluluCodesMissing:officialMissing,officialHonoluluUnexpected:officialUnexpected,officialCollectionReferenceCount:collections.length,collectionMismatches,legacyIdsMapped,duplicateLegacyIds,duplicateAliases,ambiguousOldCodes,duplicateStableIds:duplicateIds,duplicateSeriesCodes,invalidHex,missingRequired,setCounts,checks,limitations:['Oahu old-code mappings are OCR-transcribed and marked for review unless directly visually checked.','Oahu descriptive names are provisional code labels where the supplied chart does not print a name.','Only the Cranberry Kaala cross-series mapping is verified; the full Kaala catalog is not included.','HEX values are approximations sampled from official digital comparison charts, not calibrated physical ink measurements.','No browser-based visual regression test was completed.']};
fs.writeFileSync(path.join(root,'reconciliation/catalog-audit.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(Object.values(checks).some(v=>v===false))process.exitCode=1;
