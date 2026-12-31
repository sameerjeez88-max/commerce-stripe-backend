const test=require('node:test'); const assert=require('node:assert/strict');
const { formatMoney }=require('./index.js');
test('formatMoney worked example',()=>{ assert.equal(formatMoney(49.5),'$49.50'); });
