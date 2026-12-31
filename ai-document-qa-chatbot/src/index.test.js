const test=require('node:test'); const assert=require('node:assert/strict');
const { bestChunk }=require('./index.js');
test('bestChunk worked example',()=>{ assert.equal(bestChunk([{id:'a',score:2},{id:'b',score:9}]),'b'); });
