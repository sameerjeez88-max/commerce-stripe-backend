const test=require('node:test'); const assert=require('node:assert/strict');
const { shouldCaptureLead }=require('./index.js');
test('shouldCaptureLead worked example',()=>{ assert.equal(shouldCaptureLead(4,false),true); });
