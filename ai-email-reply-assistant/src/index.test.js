const test=require('node:test'); const assert=require('node:assert/strict');
const { replySubject }=require('./index.js');
test('replySubject worked example',()=>{ assert.equal(replySubject('Project update'),'Re: Project update'); });
