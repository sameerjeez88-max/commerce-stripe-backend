const test=require('node:test'); const assert=require('node:assert/strict');
const { cartTotal }=require('./index.js');
test('cartTotal worked example',()=>{ assert.equal(cartTotal([{price:25,qty:2},{price:10,qty:1}]),60); });
