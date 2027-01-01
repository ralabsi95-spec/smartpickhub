import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inspectEditorialDelta } from './editorial-quality-preflight.mjs';
const P={name:'Model A', verdict:'Choose the narrow 28 cm tray when the cabinet allows it.',source:'https://example.com/model',us_identifier:'Model A US'};
const G={slug:'example-us',products:[P],decisionSections:[]};
test('does not penalize unchanged legacy generic verdicts', ()=>{
 const bad={...G,products:[{...P,verdict:'Confirm the exact model, specifications, regional compatibility and current seller before buying.'}]};
 assert.equal(inspectEditorialDelta({guides:[bad]},{guides:[bad]}).issues.length,0);
});
test('rejects new generic and duplicate market suffix', ()=>{
 const added={...P,verdict:'Confirm the exact model, specifications, regional compatibility and current seller before buying.',us_identifier:'Model A US US'};
 const r=inspectEditorialDelta({guides:[]},{guides:[{...G,products:[added]}]});
 assert.equal(r.issues.length,2);
});
test('rejects identical new verdicts within guide and absent source', ()=>{
 const r=inspectEditorialDelta({guides:[]},{guides:[{...G,products:[P,{...P,name:'Model B',source:''}]}]});
 assert.equal(r.issues.length,3);
});
test('flags shared regional section for judgment, not automatic penalty', ()=>{
 const block={heading:'Check surface',body:'Only use the approved surface.',points:['Check exact model.']};
 const r=inspectEditorialDelta({guides:[]},{guides:[{...G,decisionSections:[block]},{...G,slug:'example-uk-buying-guide',decisionSections:[block]}]});
 assert.equal(r.issues.length,0);assert.equal(r.warnings.length,1);
});
