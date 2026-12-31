const test=require('node:test'); const assert=require('node:assert/strict');
const { toCents }=require('./index.js');
test('toCents worked example',()=>{ assert.equal(toCents(19.99),1999); });
