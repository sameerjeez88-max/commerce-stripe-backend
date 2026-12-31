const test=require('node:test'); const assert=require('node:assert/strict');
const { leadScore }=require('./index.js');
test('leadScore worked example',()=>{ assert.equal(leadScore(true,true,false),70); });
