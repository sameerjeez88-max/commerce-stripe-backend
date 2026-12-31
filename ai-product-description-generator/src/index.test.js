const test=require('node:test'); const assert=require('node:assert/strict');
const { seoTitle }=require('./index.js');
test('seoTitle worked example',()=>{ assert.equal(seoTitle('Leather Wallet','Slim RFID Design'),'Leather Wallet | Slim RFID Design'); });
