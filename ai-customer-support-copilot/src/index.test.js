const test=require('node:test'); const assert=require('node:assert/strict');
const { routeIntent }=require('./index.js');
test('routeIntent worked example',()=>{ assert.equal(routeIntent('I need a refund please'),'billing'); });
